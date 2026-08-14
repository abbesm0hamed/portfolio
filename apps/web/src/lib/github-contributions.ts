import type { Activity } from "@workspace/ui/components/kibo-ui/contribution-graph";

const GITHUB_USERNAME = "abbesm0hamed";
const CACHE_KEY = "https://portfolio.example.com/v3/github-contributions";
const FRESH_TTL_SECONDS = 6 * 60 * 60;
const EMPTY_FRESH_TTL_SECONDS = 5 * 60;
const STALE_MAX_AGE_SECONDS = 7 * 24 * 60 * 60;

const LEVEL_MAP: Record<string, 0 | 1 | 2 | 3 | 4> = {
  FIRST_QUARTILE: 1,
  FOURTH_QUARTILE: 4,
  NONE: 0,
  SECOND_QUARTILE: 2,
  THIRD_QUARTILE: 3,
};

const CONTRIBUTIONS_QUERY = `query($login: String!) {
  user(login: $login) {
    contributionsCollection {
      contributionCalendar {
        weeks {
          contributionDays {
            date
            contributionCount
            contributionLevel
          }
        }
      }
    }
  }
}`;

interface CacheEntry {
  data: Activity[];
  timestamp: number;
}

interface WaitUntil {
  waitUntil: (promise: Promise<unknown>) => void;
}

interface GraphQLResponse {
  data?: {
    user?: {
      contributionsCollection?: {
        contributionCalendar?: {
          weeks: {
            contributionDays: {
              contributionCount: number;
              contributionLevel: string;
              date: string;
            }[];
          }[];
        };
      };
    };
  };
}

let memoryCache: CacheEntry | null = null;
let inflight: Promise<Activity[]> | null = null;

const getCache = () =>
  typeof caches === "undefined"
    ? undefined
    : (caches as unknown as { default?: Cache }).default;

const readEdgeCache = async (): Promise<CacheEntry | null> => {
  const cache = getCache();

  if (!cache) {
    return null;
  }

  try {
    const response = await cache.match(CACHE_KEY);

    if (!response) {
      return null;
    }

    const entry = (await response.json()) as CacheEntry | null;

    if (!Array.isArray(entry?.data) || typeof entry?.timestamp !== "number") {
      return null;
    }

    return entry;
  } catch {
    return null;
  }
};

const writeEdgeCache = async (entry: CacheEntry) => {
  const cache = getCache();

  if (!cache) {
    return;
  }

  try {
    await cache.put(
      CACHE_KEY,
      Response.json(entry, {
        headers: {
          "Cache-Control": `public, max-age=${STALE_MAX_AGE_SECONDS}`,
        },
      })
    );
  } catch {
    // Cache write failed; the next request simply revalidates.
  }
};

const fetchContributions = async (): Promise<Activity[]> => {
  const token = import.meta.env.GITHUB_TOKEN;

  if (!token) {
    return [];
  }

  const res = await fetch("https://api.github.com/graphql", {
    body: JSON.stringify({
      query: CONTRIBUTIONS_QUERY,
      variables: { login: GITHUB_USERNAME },
    }),
    headers: {
      Authorization: `bearer ${token}`,
      "Content-Type": "application/json",
      "User-Agent": "portfolio-website",
    },
    method: "POST",
  });

  if (!res.ok) {
    return [];
  }

  const json = (await res.json()) as GraphQLResponse;

  return (
    json.data?.user?.contributionsCollection?.contributionCalendar?.weeks
      ?.flatMap((w) => w.contributionDays)
      ?.map((d) => ({
        count: d.contributionCount,
        date: d.date,
        level: LEVEL_MAP[d.contributionLevel] ?? 0,
      })) ?? []
  );
};

const freshTtlFor = (data: Activity[]) =>
  data.length > 0 ? FRESH_TTL_SECONDS : EMPTY_FRESH_TTL_SECONDS;

const isFresh = (entry: CacheEntry) =>
  Date.now() - entry.timestamp < freshTtlFor(entry.data) * 1000;

const isUsableStale = (entry: CacheEntry) =>
  Date.now() - entry.timestamp < STALE_MAX_AGE_SECONDS * 1000;

const revalidate = async (): Promise<Activity[]> => {
  inflight ??= fetchContributions();

  try {
    const data = await inflight;
    const entry = { data, timestamp: Date.now() };

    memoryCache = entry;
    await writeEdgeCache(entry);

    return data;
  } catch {
    return memoryCache?.data ?? [];
  } finally {
    inflight = null;
  }
};

const revalidateInBackground = (ctx?: WaitUntil) => {
  const promise = revalidate();

  if (ctx) {
    ctx.waitUntil(promise);
    return;
  }

  void promise;
};

const serveCacheEntry = (
  entry: CacheEntry,
  ctx?: WaitUntil
): Activity[] | null => {
  memoryCache = entry;

  if (isFresh(entry)) {
    return entry.data;
  }

  if (isUsableStale(entry)) {
    revalidateInBackground(ctx);
    return entry.data;
  }

  return null;
};

export async function getContributions(ctx?: WaitUntil): Promise<Activity[]> {
  if (memoryCache) {
    const cached = serveCacheEntry(memoryCache, ctx);

    if (cached) {
      return cached;
    }
  }

  if (inflight) {
    return inflight;
  }

  const edgeEntry = await readEdgeCache();

  if (edgeEntry) {
    const cached = serveCacheEntry(edgeEntry, ctx);

    if (cached) {
      return cached;
    }
  }

  return revalidate();
}
