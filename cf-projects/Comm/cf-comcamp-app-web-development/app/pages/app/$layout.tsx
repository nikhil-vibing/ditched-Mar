import { RoomAudioRenderer, RoomContext } from "@livekit/components-react";
import { Link, Outlet, redirect, useLocation } from "react-router";
import { SideBar } from "~/components/sidebar/sidebar";
import { query_client } from "~/lib/query_client";
import { useAuthStore } from "~/lib/stores/auth";
import { useLivekitStore } from "~/lib/stores/livekit";
import { useSocketStore } from "~/lib/stores/socket_io";
import { QueryOnboardingStatus } from "~/services/queries/member";
import { useVcFocusStore } from "./com/voice/$store.focus";
import VoiceRoomSideBar from "~/components/shared/voice-feed-sidebar";
import { EnumVoiceControleMode, useVoiceControleStore } from "~/lib/stores/voice-sidebar";
import { useMemo } from "react";

export async function clientLoader() {
      // TEMP: bypass auth/socket/onboarding for frontend-only testing
      await useAuthStore.getState().init();
      return null;
}

function calcWidth(size_num: number) {
      if (size_num == 1) return "75px";
      if (size_num == 2) return "20vw";
      if (size_num == 3) return "35vw";
}

export default function Layout() {
      const url = useLocation();
      const room = useLivekitStore((s) => s.room);
      const is_full_scree = useVcFocusStore((s) => s.vc_full_screen);

      const voice_sidebar_size = useVoiceControleStore((s) => s.size);
      const voice_control_mode = useVoiceControleStore((s) => s.mode);

      const voice_controle_visible = useMemo(() => {
            if (voice_control_mode != EnumVoiceControleMode.modern) return false;
            return !url.pathname.includes("voice");
      }, [url.pathname, voice_control_mode]);

      return (
            <main className="flex h-screen backdrop-blur-lg backdrop-brightness-50">
                  <RoomContext.Provider value={room}>
                        {!is_full_scree && <SideBar />}
                        <Outlet />

                        {voice_controle_visible && (
                              <div style={{ width: calcWidth(voice_sidebar_size) }} className="bg-white dark:bg-black shadow-xl transition-[width] ">
                                    <VoiceRoomSideBar />
                              </div>
                        )}
                        <RoomAudioRenderer room={room} />
                  </RoomContext.Provider>
            </main>
      );
}
