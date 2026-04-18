import { Router } from "express";
import { z } from "zod";

import { login, loginWithGoogle, signup } from "../services/auth-service.js";

const router = Router();

router.post("/signup", async (request, response) => {
  try {
    const input = z
      .object({
        email: z.string().email(),
        password: z.string().min(8),
        handle: z.string().min(3),
        name: z.string().min(2)
      })
      .parse(request.body);

    response.json(await signup(input));
  } catch (error) {
    response.status(400).json({ error: error instanceof Error ? error.message : "Signup failed" });
  }
});

router.post("/login", async (request, response) => {
  try {
    const input = z
      .object({
        email: z.string().email(),
        password: z.string().min(8)
      })
      .parse(request.body);

    response.json(await login(input));
  } catch (error) {
    response.status(400).json({ error: error instanceof Error ? error.message : "Login failed" });
  }
});

router.post("/google", async (request, response) => {
  try {
    const input = z
      .object({
        idToken: z.string().min(10)
      })
      .parse(request.body);

    response.json(await loginWithGoogle(input.idToken));
  } catch (error) {
    response.status(400).json({ error: error instanceof Error ? error.message : "Google login failed" });
  }
});

export default router;
