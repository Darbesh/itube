interface ModerationJob {
  videoId: string;
  transcript?: string;
  labels?: string[];
}

export async function runModerationCheck(payload: ModerationJob) {
  const sensitiveTerms = ["hate", "terror", "weapon"];
  const haystack = `${payload.transcript ?? ""} ${(payload.labels ?? []).join(" ")}`.toLowerCase();
  const hits = sensitiveTerms.filter((term) => haystack.includes(term));

  return {
    videoId: payload.videoId,
    approved: hits.length === 0,
    flaggedTerms: hits
  };
}
