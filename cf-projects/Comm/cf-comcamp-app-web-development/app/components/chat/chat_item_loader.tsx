export default function ChatTimelineSkeleton() {
      return (
            <div className="h-full w-full text-foreground">
                  {/* Header */}

                  {/* Scrollable area */}
                  <div className="h-[calc(100%-3.25rem)] overflow-y-auto">
                        <div className=" px-4 py-6">
                              <MessageBlockSkeleton count={6} />
                        </div>
                  </div>
            </div>
      );
}

function MessageBlockSkeleton({ count = 5 }: { count?: number }) {
      return (
            <div className="grid gap-3">
                  {Array.from({ length: count }).map((_, i) => (
                        <MessageRowSkeleton key={i} index={i} />
                  ))}
            </div>
      );
}

function MessageRowSkeleton({ index }: { index: number }) {
      return (
            <div className="group grid grid-cols-[auto,1fr] items-start gap-3 rounded-2xl p-2 hover:bg-muted/40">
                  {/* Avatar */}
                  <div className="pt-1">
                        <div aria-hidden className="size-9 rounded-xl bg-muted animate-pulse" />
                  </div>

                  {/* Message bubble area */}
                  <div className="min-w-0">
                        {/* Name + time row */}
                        <div className="mb-1 flex items-center gap-2">
                              <div aria-hidden className="h-4 w-28 rounded bg-muted animate-pulse" />
                              <span className="text-[11px] text-muted-foreground">•</span>
                              <div aria-hidden className="h-3 w-10 rounded bg-muted animate-pulse" />
                        </div>

                        {/* Message lines */}
                        <div className="grid gap-2">
                              <div aria-hidden className="h-4 w-[85%] rounded bg-muted animate-pulse" />
                              <div aria-hidden className="h-4 w-[70%] rounded bg-muted animate-pulse" />
                              {index % 3 === 0 && <div aria-hidden className="h-4 w-[55%] rounded bg-muted animate-pulse" />}
                        </div>

                        {/* Attachments / reactions row */}
                        <div className="mt-2 flex items-center gap-3">
                              <div aria-hidden className="h-6 w-20 rounded-full bg-muted animate-pulse" />
                              <div aria-hidden className="h-6 w-16 rounded-full bg-muted animate-pulse" />
                              <div className="ml-auto hidden items-center gap-2 sm:flex">
                                    <div aria-hidden className="h-6 w-6 rounded-md bg-muted animate-pulse" />
                                    <div aria-hidden className="h-6 w-6 rounded-md bg-muted animate-pulse" />
                              </div>
                        </div>
                  </div>
            </div>
      );
}

// Optional: wrapper to showcase inside a card-style container
export function DemoChatTimelineSkeletonCard() {
      return (
            <div className="mx-auto max-w-3xl rounded-2xl border bg-card shadow-sm">
                  <div className="border-b p-4">
                        <div className="flex items-center gap-2">
                              <div aria-hidden className="size-8 rounded-xl bg-muted animate-pulse" />
                              <div>
                                    <div aria-hidden className="h-4 w-28 rounded bg-muted animate-pulse" />
                                    <div aria-hidden className="mt-1 h-3 w-16 rounded bg-muted animate-pulse" />
                              </div>
                        </div>
                  </div>
                  <div className="h-[520px]">
                        <ChatTimelineSkeleton />
                  </div>
            </div>
      );
}
