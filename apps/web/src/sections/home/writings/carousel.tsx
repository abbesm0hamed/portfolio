import { Button } from "@workspace/ui/components/button";
import {
  Carousel,
  CarouselContent,
  CarouselControls,
  CarouselItem,
} from "@workspace/ui/components/carousel";
import type { CarouselApi } from "@workspace/ui/components/carousel";
import { useCopyToClipboard } from "@workspace/ui/hooks/use-copy-to-clipboard";
import { Icons } from "@workspace/ui/icons";
import { useCallback, useState } from "react";

interface Writing {
  date: string;
  desc: string;
  slug: string;
  num: string;
  title: string;
}

interface WritingsCarouselProps {
  writings: Writing[];
}

function pageUrl(slug: string) {
  const base = import.meta.env["PUBLIC_SERVER_URL"] as string;
  return `${base}/writings/${slug}`;
}

function CopyLinkButton({ slug }: { slug: string }) {
  const { copied, copy } = useCopyToClipboard();

  return (
    <Button
      variant="ghost"
      onClick={() => copy(`${window.location.origin}/writings/${slug}`)}
      aria-label={copied ? "Link copied" : `Copy link to this post`}
      className="h-control w-control border-t-border text-muted-foreground rounded-none border-t"
    >
      {copied ? (
        <Icons.Check className="size-4" />
      ) : (
        <Icons.Link className="size-4" />
      )}
    </Button>
  );
}

export default function WritingsCarousel({ writings }: WritingsCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);

  const setApi = useCallback((api: CarouselApi) => {
    if (!api) {
      return;
    }
    setCurrentIndex(api.selectedScrollSnap());
    api.on("select", () => setCurrentIndex(api.selectedScrollSnap()));
  }, []);

  return (
    <Carousel
      opts={{ align: "start", loop: true }}
      setApi={setApi}
      className="flex h-full flex-1 flex-col"
    >
      <div className="h-control flex items-center justify-between border-b">
        <span className="text-muted-foreground px-6 text-[0.7rem] leading-none tracking-[0.2em] uppercase">
          Writing
        </span>
        <div className="flex items-center">
          <a
            href={`/writings/${writings[currentIndex]?.slug}`}
            aria-label={`Read ${writings[currentIndex]?.title}`}
            className="h-control w-control text-muted-foreground border-l-border hover:text-foreground hover:bg-muted flex items-center justify-center border-l"
          >
            <Icons.ArrowUpRight className="size-4" />
          </a>
          <CarouselControls className="flex-row-reverse" />
        </div>
      </div>
      <CarouselContent className="m-0 h-full flex-1">
        {writings.map((post) => {
          const mdUrl = pageUrl(post.slug);
          const promptText = `Please read and summarize this article, then be ready to answer questions about it: ${mdUrl}`;
          const chatgptUrl = `https://chatgpt.com/?q=${encodeURIComponent(promptText)}`;
          const claudeUrl = `https://claude.ai/new?q=${encodeURIComponent(promptText)}`;

          return (
            <CarouselItem key={post.slug} className="p-0">
              <div className="flex h-full flex-row justify-between">
                <div className="flex flex-1 flex-col gap-4 overflow-y-auto p-6">
                  <span className="text-muted-foreground text-[0.625rem] tracking-[0.2em] uppercase">
                    {post.date}
                  </span>
                  <span className="md:layout:max-w-[40ch] max-w-[25ch] pt-4 text-[clamp(1rem,2vw,1.25rem)] leading-none font-bold tracking-[0.08em]">
                    {post.title}
                  </span>
                  <p className="text-muted-foreground layout:max-w-[55ch] max-w-[45ch] text-[1rem] leading-relaxed">
                    {post.desc}
                  </p>
                </div>
                <div className="border-border w-control flex h-full flex-col justify-between border-l">
                  <div className="flex flex-col">
                    <a
                      href={chatgptUrl}
                      target="_blank"
                      rel="noopener"
                      title="Summarize with ChatGPT"
                      className="h-control w-control border-b-border text-muted-foreground hover:bg-muted hover:text-foreground flex items-center justify-center border-b"
                    >
                      <Icons.OpenAI className="size-4" />
                    </a>
                    <a
                      href={claudeUrl}
                      target="_blank"
                      rel="noopener"
                      title="Summarize with Claude"
                      className="h-control w-control border-b-border text-muted-foreground hover:bg-muted hover:text-foreground flex items-center justify-center border-b"
                    >
                      <Icons.Claude className="size-4" />
                    </a>
                  </div>
                  <CopyLinkButton slug={post.slug} />
                </div>
              </div>
            </CarouselItem>
          );
        })}
      </CarouselContent>
    </Carousel>
  );
}
