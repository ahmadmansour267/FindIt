const base = (
  process.env.EXPO_PUBLIC_API_URL || "http://127.0.0.1:4000"
).replace(/\/$/, "");
export async function request(
  path,
  method = "GET",
  body = undefined,
  token = "",
) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 15000);
  try {
    const response = await fetch(base + path, {
      method,
      signal: controller.signal,
      headers: {
        "Content-Type": "application/json",
        ...(token ? { Authorization: "Bearer " + token } : {}),
      },
      body: JSON.stringify(body),
    });
    const data = await response.json();
    if (!response.ok)
      throw Object.assign(new Error(data.error || "Request failed."), {
        status: response.status,
      });
    return data;
  } catch (error) {
    if (error.status) throw error;
    throw new Error(
      "Cannot reach FindIt. Check your connection and API address.",
    );
  } finally {
    clearTimeout(timer);
  }
}
