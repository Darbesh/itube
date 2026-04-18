import { v4 as uuid } from "uuid";

import { env } from "../config/env.js";
import { createSignedUploadUrl } from "../lib/s3.js";
import { mockStore } from "../store/mock-store.js";

import type { UploadRequest, Video } from "@itube/contracts";

export const createUploadPlan = async (creatorId: string, input: UploadRequest) => {
  const videoId = uuid();
  const key = `${creatorId}/${videoId}/source/${input.filename}`;
  const uploadUrl = await createSignedUploadUrl(key, input.mimeType);

  const creator = mockStore.users.find((user) => user.id === creatorId) ?? mockStore.users[0];

  const video: Video = {
    id: videoId,
    creatorId,
    creator: {
      id: creator.id,
      handle: creator.handle,
      name: creator.name,
      avatarUrl: creator.avatarUrl,
      verified: creator.verified
    },
    kind: input.kind,
    title: input.title,
    description: input.description,
    tags: input.tags,
    language: "en",
    visibility: "public",
    assets: {
      manifestUrl: `${env.AWS_CLOUDFRONT_URL}/${creatorId}/${videoId}/master.m3u8`,
      thumbnailUrl: `${env.AWS_CLOUDFRONT_URL}/${creatorId}/${videoId}/thumbnail.jpg`,
      durationSeconds: input.kind === "short" ? 30 : 600,
      playbackUrls: [`${env.AWS_CLOUDFRONT_URL}/${creatorId}/${videoId}/master.m3u8`]
    },
    stats: {
      views: 0,
      likes: 0,
      comments: 0,
      shares: 0,
      averageWatchTime: 0,
      ctr: 0
    },
    createdAt: new Date().toISOString(),
    publishedAt: new Date().toISOString()
  };

  mockStore.videos.unshift(video);

  return {
    video,
    uploadUrl,
    objectKey: key,
    workerJob: {
      name: "video:process",
      payload: {
        videoId,
        creatorId,
        objectKey: key,
        kind: input.kind
      }
    }
  };
};

export const getVideoById = (videoId: string) => mockStore.videos.find((video) => video.id === videoId);

export const getTrendingVideos = () =>
  [...mockStore.videos].sort(
    (a, b) => b.stats.views + b.stats.likes * 5 - (a.stats.views + a.stats.likes * 5)
  );
