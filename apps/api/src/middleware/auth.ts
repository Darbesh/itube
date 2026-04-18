import type { NextFunction, Request, Response } from "express";

import { verifyToken } from "../lib/jwt.js";

declare global {
  namespace Express {
    interface Request {
      auth?: {
        userId: string;
        email: string;
        handle: string;
      };
    }
  }
}

export const requireAuth = (request: Request, response: Response, next: NextFunction) => {
  const header = request.headers.authorization;

  if (!header) {
    response.status(401).json({ error: "Missing authorization header" });
    return;
  }

  const token = header.replace("Bearer ", "");

  try {
    const payload = verifyToken(token);

    request.auth = {
      userId: payload.sub,
      email: payload.email,
      handle: payload.handle
    };
  } catch {
    response.status(401).json({ error: "Invalid token" });
    return;
  }

  next();
};
