import bcrypt from "bcryptjs";
import { OAuth2Client } from "google-auth-library";
import { v4 as uuid } from "uuid";

import { env } from "../config/env.js";
import { signToken } from "../lib/jwt.js";
import { mockStore } from "../store/mock-store.js";

import type { User } from "@itube/contracts";

const googleClient = env.GOOGLE_CLIENT_ID ? new OAuth2Client(env.GOOGLE_CLIENT_ID) : null;

export const signup = async (input: {
  email: string;
  password: string;
  handle: string;
  name: string;
}) => {
  const existing = mockStore.users.find(
    (user) => user.email === input.email || user.handle === input.handle
  );

  if (existing) {
    throw new Error("Account already exists");
  }

  const passwordHash = await bcrypt.hash(input.password, 10);

  const user: User = {
    id: uuid(),
    email: input.email,
    handle: input.handle,
    name: input.name,
    avatarUrl:
      "https://images.unsplash.com/photo-1527980965255-d3b416303d12?auto=format&fit=crop&w=200&q=80",
    bio: "New creator on iTube.",
    subscribers: 0,
    following: 0,
    verified: false
  };

  mockStore.users.push(user);
  mockStore.demoCredentials.set(user.email, passwordHash);

  return {
    user,
    token: signToken({ sub: user.id, email: user.email, handle: user.handle })
  };
};

export const login = async (input: { email: string; password: string }) => {
  const user = mockStore.users.find((entry) => entry.email === input.email);

  if (!user) {
    throw new Error("Invalid email or password");
  }

  const stored = mockStore.demoCredentials.get(user.email);

  if (!stored) {
    if (input.password !== "password123!") {
      throw new Error("Invalid email or password");
    }
  } else if (stored.startsWith("$2")) {
    const matches = await bcrypt.compare(input.password, stored);

    if (!matches) {
      throw new Error("Invalid email or password");
    }
  } else if (stored !== input.password) {
    throw new Error("Invalid email or password");
  }

  return {
    user,
    token: signToken({ sub: user.id, email: user.email, handle: user.handle })
  };
};

export const loginWithGoogle = async (idToken: string) => {
  if (!googleClient) {
    throw new Error("Google login is not configured");
  }

  const ticket = await googleClient.verifyIdToken({
    idToken,
    audience: env.GOOGLE_CLIENT_ID
  });
  const payload = ticket.getPayload();

  if (!payload?.email) {
    throw new Error("Unable to verify Google account");
  }

  let user = mockStore.users.find((entry) => entry.email === payload.email);

  if (!user) {
    user = {
      id: uuid(),
      email: payload.email,
      handle: payload.email.split("@")[0],
      name: payload.name ?? payload.email.split("@")[0],
      avatarUrl: payload.picture ?? "",
      bio: "Joined with Google.",
      subscribers: 0,
      following: 0,
      verified: true
    };
    mockStore.users.push(user);
    mockStore.demoCredentials.set(user.email, "password123!");
  }

  return {
    user,
    token: signToken({ sub: user.id, email: user.email, handle: user.handle })
  };
};
