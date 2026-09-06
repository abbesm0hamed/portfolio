import { Button } from "@workspace/ui/components/button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@workspace/ui/components/popover";
import { useCopyToClipboard } from "@workspace/ui/hooks/use-copy-to-clipboard";
import { Icons } from "@workspace/ui/icons";

export function CopyCloneButton({ repo }: { repo: string }) {
  const { copied, copy } = useCopyToClipboard();
  const cloneCommand = `git clone ${repo}.git`;

  return (
    <Popover>
      <PopoverTrigger
        render={
          <Button
            variant="ghost"
            aria-label="Clone repository command"
            className="h-control w-control text-muted-foreground hover:text-foreground border-l-border m-0 rounded-none border-l p-0 px-0"
          />
        }
      >
        <Icons.GitClone className="size-4" />
      </PopoverTrigger>
      <PopoverContent
        align="end"
        side="top"
        sideOffset={0}
        className="h-control border-border w-auto rounded-none border-b-0 p-0"
      >
        <Button
          size="sm"
          variant="ghost"
          onClick={() => copy(cloneCommand)}
          className="hover:bg-muted text-muted-foreground hover:text-foreground gap-1.5 rounded-none px-2.5 font-sans text-xs"
        >
          {copied ? (
            <>
              <Icons.Check className="size-3.5 text-emerald-500" />
              <span className="font-medium text-emerald-500">
                Copied git clone
              </span>
            </>
          ) : (
            <>
              <Icons.Copy className="size-3.5" />
              <span>Copy git clone command</span>
            </>
          )}
        </Button>
      </PopoverContent>
    </Popover>
  );
}
