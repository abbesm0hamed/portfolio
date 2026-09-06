import { Button } from "@workspace/ui/components/button";
import { Icons } from "@workspace/ui/icons";

import { CopyCloneButton } from "./copy-clone-button";
import WorkImages from "./work-images";

export interface Work {
  desc: string;
  slug: string;
  images: string[];
  title: string;
  num: string;
  role: string;
  stack: string;
  year: string;
  isPublic?: boolean;
  repo?: string;
  url?: string;
}

export function WorkSlide({ work }: { work: Work }) {
  const hasMultipleImages = work.images.length > 1;
  const hasImages = work.images.length > 0;

  return (
    <div className="layout:grid-cols-[1fr_2fr] layout:grid-rows-1 grid size-full grid-rows-[0.45fr_0.55fr]">
      <div className="layout:h-full flex min-h-0 min-w-0 flex-col overflow-hidden">
        <div className="flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto p-6">
          <span className="text-muted-foreground text-[0.625rem] tracking-[0.2em] uppercase">
            {work.year} — {work.role} — {work.stack}
          </span>
          <span className="mt-4 text-[clamp(1rem,2vw,1.25rem)] leading-none font-bold tracking-[0.08em]">
            {work.title}
          </span>
          <p className="text-muted-foreground text-[1rem] leading-relaxed">
            {work.desc}
          </p>
        </div>
        <div className="h-control border-t-border flex w-full justify-between border-t">
          {work.repo ? (
            <a
              href={work.repo}
              rel="noopener noreferrer"
              target="_blank"
              className="h-control w-control border-r-border flex items-center justify-center border-r"
            >
              <Button
                className="h-control w-control text-muted-foreground hover:text-foreground m-0 rounded-none p-0"
                variant="ghost"
              >
                <Icons.GitRepository className="size-4" />
              </Button>
            </a>
          ) : null}
          <div className="flex-1" />
          {work.repo && work.isPublic !== false ? (
            <CopyCloneButton repo={work.repo} />
          ) : null}
        </div>
      </div>

      <div className="layout:border-l layout:border-l-border layout:h-full max-layout:border-t min-h-0 min-w-0 overflow-hidden">
        <div className="relative size-full overflow-hidden">
          {hasMultipleImages ? (
            <WorkImages images={work.images} title={work.title} />
          ) : (
            <img
              alt={work.title}
              className="size-full object-cover"
              src={hasImages ? work.images[0] : "/images/gh_cover.jpg"}
            />
          )}
        </div>
      </div>
    </div>
  );
}
