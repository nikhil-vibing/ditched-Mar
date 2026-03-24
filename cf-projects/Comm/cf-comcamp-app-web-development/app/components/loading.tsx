import { Loader2 } from "lucide-react";

export function Loading({ text }: { text: string }) {
      return (
            <div className="flex flex-col items-center justify-center min-h-[400px] w-full space-y-4">
                  <Loader2 className="h-8 w-8 text-muted-foreground animate-spin opacity-80" />
                  <p className="text-xs font-black uppercase tracking-widest text-muted-foreground animate-pulse">{text}</p>
            </div>
      );
}
