self.addEventListener("push", function (event) {
      console.log("PUSH EVENT RECEIVED!", event);

      const payload = event.data.json();
      const { body, icon, image, badge, url, title } = payload;

      const notificationTitle = title ?? "Hi";

      const notificationOptions = {
            body,
            icon,
            image,
            data: { url },
            badge,
      };

      event.waitUntil(
            self.registration.showNotification(notificationTitle, notificationOptions).then(() => {
                  sendDeliveryReportAction();
            }),
      );
});
