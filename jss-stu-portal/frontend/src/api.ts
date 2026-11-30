const configuredApiUrl = import.meta.env.VITE_API_URL?.trim();

export class ApiError extends Error {
  constructor(message: string, readonly status?: number) {
    super(message);
    this.name = "ApiError";
  }
}

export async function loginStudent(identifier: string, password: string) {
  if (!configuredApiUrl && import.meta.env.PROD) {
    throw new ApiError("Login service is not configured. Please contact support.");
  }

  const baseUrl = (configuredApiUrl || "").replace(/\/+$/, "");
  let response: Response;
  try {
    response = await fetch(`${baseUrl}/api/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ identifier, password }),
    });
  } catch {
    throw new ApiError("Could not reach the login service. Please try again later.");
  }

  const body = await response.json().catch(() => ({}));
  if (!response.ok) {
    if (response.status === 401) throw new ApiError("Invalid USN or password.", 401);
    throw new ApiError(body.detail || "Login failed. Please try again.", response.status);
  }
  if (typeof body.access_token !== "string" || body.token_type?.toLowerCase() !== "bearer") {
    throw new ApiError("The login service returned an invalid response.");
  }
  return body as { access_token: string; token_type: "bearer"; role: string };
}
