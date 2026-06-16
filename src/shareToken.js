export function buildShareToken(userId, expiresAt) {
  const rawToken = `${userId}:${expiresAt}`;

  return Buffer.from(rawToken).toString("base64");
}
