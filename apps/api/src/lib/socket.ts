import type { Server as HttpServer } from "node:http";

import { Server } from "socket.io";

export const createSocketServer = (server: HttpServer) =>
  new Server(server, {
    cors: {
      origin: "*"
    }
  });
