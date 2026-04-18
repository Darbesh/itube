export const evaluateUploadedVideo = (input: { title: string; description: string; tags: string[] }) => {
  const blockedKeywords = ["violence", "hate", "terror"];
  const haystack = `${input.title} ${input.description} ${input.tags.join(" ")}`.toLowerCase();
  const hits = blockedKeywords.filter((keyword) => haystack.includes(keyword));

  return {
    approved: hits.length === 0,
    confidence: hits.length === 0 ? 0.98 : 0.41,
    reasons: hits.length === 0 ? ["No risky keywords detected"] : hits
  };
};
