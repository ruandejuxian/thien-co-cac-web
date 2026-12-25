self.addEventListener("push", (event) => {
  event.waitUntil(
    self.registration.showNotification("Thiên Cơ Các", {
      body: "Bạn có thông báo mới. Chạm để mở phòng tư vấn.",
      icon: "/moon.svg",
      tag: "thienco-chat",
    }),
  );
});
self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  event.waitUntil(
    (async () => {
      const target = new URL("/#chat", self.location.origin).href;
      const windows = await clients.matchAll({
        type: "window",
        includeUncontrolled: true,
      });
      const chat = windows.find((w) => w.url === target);
      if (chat) return chat.focus();
      return clients.openWindow(target);
    })(),
  );
});
