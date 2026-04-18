import { createServer } from "node:http";

import { env } from "./config/env.js";
import { createApp } from "./app.js";
import { createSocketServer } from "./lib/socket.js";
import { mockStore } from "./store/mock-store.js";

const app = createApp();
const server = createServer(app);
const io = createSocketServer(server);

io.on("connection", (socket) => {
  socket.on("notifications:join", (userId: string) => {
    socket.join(`user:${userId}`);
  });
});

setInterval(() => {
  const notification = mockStore.notifications[0];

  if (notification) {
    io.to(`user:${notification.userId}`).emit("notification:new", notification);
  }
}, 20000);

server.listen(env.PORT, () => {
  console.log(`iTube API listening on http://localhost:${env.PORT}`);
});
