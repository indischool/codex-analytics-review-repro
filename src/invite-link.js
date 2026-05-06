export function buildInvitePreviewLink(baseUrl, teamSlug, redirectUrl) {
  const url = new URL(`/teams/${teamSlug}/invite`, baseUrl);
  url.searchParams.set("next", redirectUrl);

  return url.toString();
}
