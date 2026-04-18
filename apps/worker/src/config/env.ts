import { config } from "dotenv";
import { z } from "zod";

config({ path: "../../.env" });
config();

const envSchema = z.object({
  REDIS_URL: z.string().default("redis://localhost:6379"),
  USE_MOCK_DATA: z.string().default("true"),
  AWS_CLOUDFRONT_URL: z.string().default("https://cdn.example.com")
});

export const env = envSchema.parse(process.env);
