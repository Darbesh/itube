# API Endpoints

Base URL: `/api`

## Auth

- `POST /auth/signup`
- `POST /auth/login`
- `POST /auth/google`

## Users

- `GET /users/:handle`
- `POST /users/:creatorId/subscribe`

## Videos

- `GET /videos/trending/list`
- `GET /videos/:videoId`
- `POST /videos/upload`

## Feed

- `GET /feed/home?userId=:id`
- `GET /feed/shorts?userId=:id`

## Comments

- `GET /comments/:videoId`
- `POST /comments/:videoId`

## Dashboard

- `GET /dashboard/creator`

## History

- `GET /history`
- `POST /history/watch`

## Interactions

- `POST /interactions/:videoId`

## Search

- `GET /search?q=:query`

## Notifications

- `GET /notifications`

## Moderation

- `POST /moderation/scan`

## Ads

- `GET /ads/preroll`
- `GET /ads/midroll`

## Suggested Next Endpoints

- `POST /videos/:videoId/like`
- `POST /videos/:videoId/share`
- `POST /history/watch`
- `GET /history`
- `GET /search/trending`
- `POST /reports`
- `GET /dashboard/videos/:videoId`
- `POST /ads/events`
