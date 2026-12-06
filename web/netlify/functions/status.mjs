// GET /api/status -> whether the server is configured. Never returns the key itself.
export default async () => Response.json({
  apiKeyConfigured: Boolean(process.env.ANTHROPIC_API_KEY),
  passwordRequired: Boolean(process.env.APP_PASSWORD),
});

export const config = { path: "/api/status", method: "GET" };
