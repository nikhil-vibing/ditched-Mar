import React, { useState } from "react";
import { Icon } from "@iconify/react";
import { Card, CardContent, CardHeader, CardTitle } from "~/components/ui/card";
import { Button } from "~/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "~/components/ui/avatar";
import { Separator } from "~/components/ui/separator";

export default function DiscordVoiceChannel() {
      const [isConnected, setIsConnected] = useState(false);
      const [isMuted, setIsMuted] = useState(false);
      const [isDeafened, setIsDeafened] = useState(false);

      const channelMembers = [
            { id: 1, name: "Alex Johnson", avatar: "", status: "speaking", muted: false },
            { id: 2, name: "Sarah Chen", avatar: "", status: "idle", muted: false },
            { id: 3, name: "Mike Torres", avatar: "", status: "idle", muted: true },
            { id: 4, name: "Emma Davis", avatar: "", status: "speaking", muted: false },
      ];

      const handleConnect = () => {
            setIsConnected(!isConnected);
      };

      const toggleMute = () => {
            setIsMuted(!isMuted);
      };

      const toggleDeafen = () => {
            setIsDeafened(!isDeafened);
            if (!isDeafened) setIsMuted(true);
      };

      return (
            <div className="min-h-screen bg-background flex items-center justify-center p-6 w-full">
                  <Card className="w-full max-w-md border shadow-sm">
                        <CardHeader className="space-y-1">
                              <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                                          <Icon icon="mdi:volume-high" className="w-5 h-5 text-primary" />
                                    </div>
                                    <div className="flex-1">
                                          <CardTitle className="text-lg">General Voice</CardTitle>
                                          <p className="text-sm text-muted-foreground">{channelMembers.length} online</p>
                                    </div>
                              </div>
                        </CardHeader>

                        <CardContent className="space-y-6">
                              {/* Members List */}
                              <div className="space-y-2">
                                    {channelMembers.map((member) => (
                                          <div key={member.id} className="flex items-center gap-3 p-2 rounded-md hover:bg-accent transition-colors">
                                                <div className="relative">
                                                      <Avatar className="w-9 h-9">
                                                            <AvatarImage src={member.avatar} />
                                                            <AvatarFallback className="text-xs">
                                                                  {member.name
                                                                        .split(" ")
                                                                        .map((n) => n[0])
                                                                        .join("")}
                                                            </AvatarFallback>
                                                      </Avatar>
                                                      {member.status === "speaking" && !member.muted && (
                                                            <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-green-500 rounded-full border-2 border-background" />
                                                      )}
                                                </div>
                                                <div className="flex-1 min-w-0">
                                                      <p className="text-sm font-medium truncate">{member.name}</p>
                                                </div>
                                                {member.muted && <Icon icon="mdi:microphone-off" className="w-4 h-4 text-muted-foreground" />}
                                          </div>
                                    ))}
                              </div>

                              <Separator />

                              {/* Connection Status */}
                              {isConnected && (
                                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                                          <span>Connected</span>
                                    </div>
                              )}

                              {/* Control Buttons */}
                              <div className="space-y-2">
                                    <Button onClick={handleConnect} className="w-full" variant={isConnected ? "destructive" : "default"}>
                                          <Icon icon={isConnected ? "mdi:phone-hangup" : "mdi:phone"} className="w-4 h-4 mr-2" />
                                          {isConnected ? "Leave" : "Join Voice"}
                                    </Button>

                                    {isConnected && (
                                          <div className="grid grid-cols-2 gap-2">
                                                <Button onClick={toggleMute} variant={isMuted ? "destructive" : "outline"} size="sm">
                                                      <Icon icon={isMuted ? "mdi:microphone-off" : "mdi:microphone"} className="w-4 h-4 mr-2" />
                                                      {isMuted ? "Unmute" : "Mute"}
                                                </Button>

                                                <Button onClick={toggleDeafen} variant={isDeafened ? "destructive" : "outline"} size="sm">
                                                      <Icon icon={isDeafened ? "mdi:headset-off" : "mdi:headset"} className="w-4 h-4 mr-2" />
                                                      {isDeafened ? "Hear" : "Deafen"}
                                                </Button>
                                          </div>
                                    )}
                              </div>
                        </CardContent>
                  </Card>
            </div>
      );
}
