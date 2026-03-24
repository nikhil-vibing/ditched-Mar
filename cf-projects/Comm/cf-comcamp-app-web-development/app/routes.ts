import { type RouteConfig, layout, route, index } from "@react-router/dev/routes";

export default [
      index("./pages/sign_in.tsx"),
      route("/disabled", "./pages/disabled.tsx"),
      layout("./pages/app/$layout.tsx", [
            route("app", "./pages/app/dashboard/dashboard.tsx"),
            route("app/lf/:feed_id/overview", "./pages/app/lf/[feed_id]/overview.tsx"),
            layout("./pages/app/lf/[feed_id]/player/$layout.tsx", [route("app/lf/:feed_id/player", "./pages/app/lf/[feed_id]/player/index.tsx")]),
            // route("app/tiers", "./pages/app/tiers.temp.tsx"),
            // route("app/com/voice", "./pages/app/com_temp.tsx"),
            route("app/com/voice", "./pages/app/com_temp.tsx"),
            // route("app/sf/:feed_id", "./pages/app/sf/temp.tsx"),

            route("app/sf/upload-reel", "./pages/app/sf/upload-reel.tsx"),
            route("app/sf/:feed_id", "./pages/app/sf/[feed_id].tsx"),

            route("app/com/chat/:feed_id", "./pages/app/com/chats/[feed_id].tsx"),
            route("app/com/voice/:feed_id", "./pages/app/com/voice/[feed_id].tsx"),
            route("app/custom_app/:feed_id", "./pages/app/custom_app/[feed_id].tsx"),
            route("app/profile", "./pages/app/profile.tsx"),
      ]),

      route("onboarding", "./pages/app/onboarding.tsx"),

      // Note: fix error
      route("/.well-known/appspecific/com.chrome.devtools.json", "./lib/devtool.json"),
] satisfies RouteConfig;
