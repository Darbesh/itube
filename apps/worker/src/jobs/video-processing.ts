import { spawn } from "node:child_process";
import { mkdir } from "node:fs/promises";
import path from "node:path";

interface VideoProcessingJob {
  videoId: string;
  creatorId: string;
  objectKey: string;
  kind: "video" | "short";
}

const run = (command: string, args: string[]) =>
  new Promise<void>((resolve, reject) => {
    const child = spawn(command, args, { stdio: "inherit" });

    child.on("close", (code) => {
      if (code === 0) resolve();
      else reject(new Error(`${command} exited with code ${code}`));
    });
  });

export async function processVideoJob(payload: VideoProcessingJob) {
  const outputRoot = path.join("tmp", payload.creatorId, payload.videoId);
  await mkdir(outputRoot, { recursive: true });

  if (process.env.USE_MOCK_DATA === "true") {
    console.log(`[worker] mock transcoding ${payload.videoId}`);
    return {
      manifestUrl: `${process.env.AWS_CLOUDFRONT_URL}/${payload.creatorId}/${payload.videoId}/master.m3u8`,
      thumbnailUrl: `${process.env.AWS_CLOUDFRONT_URL}/${payload.creatorId}/${payload.videoId}/thumbnail.jpg`
    };
  }

  // This pipeline creates an adaptive HLS ladder and a poster frame for the player.
  await run("ffmpeg", [
    "-i",
    payload.objectKey,
    "-filter_complex",
    "[0:v]split=2[v1][v2];[v1]scale=w=1920:h=1080[v1080];[v2]scale=w=854:h=480[v480]",
    "-map",
    "[v1080]",
    "-map",
    "0:a?",
    "-c:v:0",
    "libx264",
    "-b:v:0",
    "5000k",
    "-map",
    "[v480]",
    "-map",
    "0:a?",
    "-c:v:1",
    "libx264",
    "-b:v:1",
    "1500k",
    "-f",
    "hls",
    "-hls_time",
    "4",
    "-hls_playlist_type",
    "vod",
    "-master_pl_name",
    "master.m3u8",
    path.join(outputRoot, "%v", "index.m3u8")
  ]);

  await run("ffmpeg", [
    "-i",
    payload.objectKey,
    "-ss",
    "00:00:03",
    "-frames:v",
    "1",
    path.join(outputRoot, "thumbnail.jpg")
  ]);

  return {
    manifestUrl: path.join(outputRoot, "master.m3u8"),
    thumbnailUrl: path.join(outputRoot, "thumbnail.jpg")
  };
}
