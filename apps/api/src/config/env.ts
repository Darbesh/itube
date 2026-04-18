import { config } from "dotenv";
import { z } from "zod";

config({ path: "../../.env" });
config();

const envSchema = z.object({
  PORT: z.coerce.number().default(4000),
  DATABASE_URL: z.string().default("postgres://postgres:postgres@localhost:5432/itube"),
  REDIS_URL: z.string().default("redis://localhost:6379"),
  JWT_SECRET: z.string().default("super-secret-key"),
  GOOGLE_CLIENT_ID: z.string().optional(),
  AWS_REGION: z.string().default("us-east-1"),
  AWS_ACCESS_KEY_ID: z.string().default("dev"),
  AWS_SECRET_ACCESS_KEY: z.string().default("dev"),
  AWS_S3_BUCKET: z.string().default("itube-videos"),
  AWS_CLOUDFRONT_URL: z.string().default("https://cdn.example.com")
});

export const env = envSchema.parse(process.env);
