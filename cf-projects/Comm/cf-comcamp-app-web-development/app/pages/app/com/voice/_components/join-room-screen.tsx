import "@livekit/components-styles";
import { Card, CardHeader, CardContent } from "~/components/ui/card";
import { useLivekitStore } from "~/lib/stores/livekit";
import { Button } from "~/components/ui/button";

export function JoinRoomScreen({ feed_id }: { feed_id: string }) {
      const join_room = useLivekitStore((s) => s.joinRoom);

      return (
            <div className="h-screen w-full flex items-center justify-center bg-linear-to-br from-background to-muted/40 p-4">
                  <div className="w-full max-w-md">
                        <Card className="rounded-2xl shadow-lg border border-border/40 bg-card">
                              <CardHeader className="text-center space-y-2 pb-2">
                                    <h1 className="text-2xl font-semibold tracking-tight">Join Room</h1>
                                    <p className="text-muted-foreground text-sm">You're about to enter the session.</p>
                              </CardHeader>

                              <CardContent className="px-6 pb-6">
                                    <div className="w-full flex flex-col gap-4 mt-4">
                                          <Button className="w-full h-11 text-base rounded-xl" onClick={() => join_room(feed_id)}>
                                                Join now
                                          </Button>
                                    </div>
                              </CardContent>
                        </Card>
                  </div>
            </div>
      );
}
