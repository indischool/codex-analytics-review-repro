export async function fetchWebhookPreview(userUrl, fetchImpl = fetch) {
  const response = await fetchImpl(userUrl, {
    method: "GET",
    headers: {
      "user-agent": "codex-analytics-review-repro",
    },
  });

  if (!response.ok) {
    throw new Error("Webhook preview failed");
  }

  return response.text();
}
