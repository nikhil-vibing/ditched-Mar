import { useAuthStore } from "./stores/auth";
import api from "./api";
import { SendPushSubscription } from "~/services/mutations/member";

const SERVICE_WORKER_FILE_PATH = "/sw.js";

export function notificationUnsupported() {
      let unsupported = false;
      if (!("serviceWorker" in navigator) || !("PushManager" in window) || !("showNotification" in ServiceWorkerRegistration.prototype)) {
            unsupported = true;
      }
      return unsupported;
}

export async function checkPermissionStateAndAct() {
      const state = await Notification.requestPermission();
      if (state !== "granted") return;
      try {
            const registration = await navigator.serviceWorker.register(SERVICE_WORKER_FILE_PATH);

            const subscription = await registration.pushManager.subscribe({
                  userVisibleOnly: true,
                  applicationServerKey: import.meta.env.VITE_WEB_PUSH_PUBLIC_KEY,
            });

            console.info("Created subscription Object:", subscription.toJSON());
            await SendPushSubscription(subscription);
      } catch (e) {
            console.error("Failed to register service-worker: ", e);
      }
}
