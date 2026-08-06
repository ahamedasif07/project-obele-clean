export function getClientIp(request) {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0]?.trim() || "unknown";
  }
  return request.headers.get("x-real-ip") || "unknown";
}

export function getGeoFromRequest(request) {
  return {
    country: request.headers.get("x-vercel-ip-country") || null,
    region: request.headers.get("x-vercel-ip-country-region") || null,
    city: request.headers.get("x-vercel-ip-city") || null,
  };
}

export function getUserAgent(request) {
  return request.headers.get("user-agent") || null;
}
