CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  handle VARCHAR(40) NOT NULL UNIQUE,
  email VARCHAR(255) NOT NULL UNIQUE,
  password_hash TEXT,
  name VARCHAR(120) NOT NULL,
  avatar_url TEXT NOT NULL,
  bio TEXT DEFAULT '',
  verified BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE subscriptions (
  subscriber_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  creator_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY (subscriber_id, creator_id)
);

CREATE TABLE videos (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  creator_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  kind VARCHAR(16) NOT NULL CHECK (kind IN ('video', 'short')),
  title VARCHAR(180) NOT NULL,
  description TEXT NOT NULL,
  tags TEXT[] NOT NULL DEFAULT '{}',
  language VARCHAR(8) NOT NULL DEFAULT 'en',
  visibility VARCHAR(16) NOT NULL DEFAULT 'public',
  source_object_key TEXT,
  duration_seconds INTEGER NOT NULL DEFAULT 0,
  manifest_url TEXT,
  thumbnail_url TEXT,
  status VARCHAR(24) NOT NULL DEFAULT 'processing',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  published_at TIMESTAMPTZ,
  search_vector TSVECTOR
);

CREATE INDEX videos_search_idx ON videos USING GIN(search_vector);
CREATE INDEX videos_creator_idx ON videos(creator_id, published_at DESC);
CREATE INDEX videos_kind_idx ON videos(kind, published_at DESC);

CREATE TABLE video_stats (
  video_id UUID PRIMARY KEY REFERENCES videos(id) ON DELETE CASCADE,
  views BIGINT NOT NULL DEFAULT 0,
  likes BIGINT NOT NULL DEFAULT 0,
  comments BIGINT NOT NULL DEFAULT 0,
  shares BIGINT NOT NULL DEFAULT 0,
  watch_seconds BIGINT NOT NULL DEFAULT 0,
  avg_watch_seconds NUMERIC(10, 2) NOT NULL DEFAULT 0,
  ctr NUMERIC(6, 4) NOT NULL DEFAULT 0
);

CREATE TABLE comments (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  video_id UUID NOT NULL REFERENCES videos(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  parent_id UUID REFERENCES comments(id) ON DELETE CASCADE,
  message TEXT NOT NULL,
  likes BIGINT NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX comments_video_idx ON comments(video_id, created_at DESC);

CREATE TABLE video_reactions (
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  video_id UUID NOT NULL REFERENCES videos(id) ON DELETE CASCADE,
  reaction_type VARCHAR(16) NOT NULL CHECK (reaction_type IN ('like', 'share', 'save')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY (user_id, video_id, reaction_type)
);

CREATE TABLE watch_history (
  id BIGSERIAL PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  video_id UUID NOT NULL REFERENCES videos(id) ON DELETE CASCADE,
  watch_duration_seconds INTEGER NOT NULL,
  completed BOOLEAN NOT NULL DEFAULT FALSE,
  skipped BOOLEAN NOT NULL DEFAULT FALSE,
  replayed BOOLEAN NOT NULL DEFAULT FALSE,
  clicked BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX watch_history_user_idx ON watch_history(user_id, created_at DESC);
CREATE INDEX watch_history_video_idx ON watch_history(video_id, created_at DESC);

CREATE TABLE recommendation_features (
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  video_id UUID NOT NULL REFERENCES videos(id) ON DELETE CASCADE,
  watch_time_score NUMERIC(6, 4) NOT NULL DEFAULT 0,
  ctr_score NUMERIC(6, 4) NOT NULL DEFAULT 0,
  engagement_score NUMERIC(6, 4) NOT NULL DEFAULT 0,
  freshness_score NUMERIC(6, 4) NOT NULL DEFAULT 0,
  skip_rate NUMERIC(6, 4) NOT NULL DEFAULT 0,
  rewatch_rate NUMERIC(6, 4) NOT NULL DEFAULT 0,
  content_similarity NUMERIC(6, 4) NOT NULL DEFAULT 0,
  collaborative_boost NUMERIC(6, 4) NOT NULL DEFAULT 0,
  final_score NUMERIC(8, 4) NOT NULL DEFAULT 0,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY (user_id, video_id)
);

CREATE TABLE notifications (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  type VARCHAR(32) NOT NULL,
  title VARCHAR(180) NOT NULL,
  body TEXT NOT NULL,
  read BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX notifications_user_idx ON notifications(user_id, created_at DESC);

CREATE TABLE creator_earnings (
  id BIGSERIAL PRIMARY KEY,
  creator_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  video_id UUID REFERENCES videos(id) ON DELETE SET NULL,
  amount_usd NUMERIC(12, 2) NOT NULL,
  source VARCHAR(24) NOT NULL CHECK (source IN ('ads', 'bonus', 'sponsorship')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE ad_events (
  id BIGSERIAL PRIMARY KEY,
  video_id UUID REFERENCES videos(id) ON DELETE SET NULL,
  ad_slot VARCHAR(24) NOT NULL CHECK (ad_slot IN ('preroll', 'midroll')),
  event_type VARCHAR(24) NOT NULL CHECK (event_type IN ('impression', 'click', 'complete')),
  user_id UUID REFERENCES users(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE moderation_reports (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  video_id UUID REFERENCES videos(id) ON DELETE CASCADE,
  reporter_id UUID REFERENCES users(id) ON DELETE SET NULL,
  reason VARCHAR(120) NOT NULL,
  status VARCHAR(24) NOT NULL DEFAULT 'open',
  model_score NUMERIC(6, 4),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE OR REPLACE FUNCTION videos_search_vector_trigger() RETURNS trigger AS $$
BEGIN
  NEW.search_vector :=
    setweight(to_tsvector('english', coalesce(NEW.title, '')), 'A') ||
    setweight(to_tsvector('english', coalesce(NEW.description, '')), 'B') ||
    setweight(to_tsvector('english', coalesce(array_to_string(NEW.tags, ' '), '')), 'C');
  RETURN NEW;
END
$$ LANGUAGE plpgsql;

CREATE TRIGGER videos_search_vector_update
BEFORE INSERT OR UPDATE ON videos
FOR EACH ROW
EXECUTE FUNCTION videos_search_vector_trigger();
