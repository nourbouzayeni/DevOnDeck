export const apiRoot = "http://localhost:8080/api";

export async function sessionRequest(path, method = "GET", body) {
  const options = { method, credentials: "include", headers: {} };
  if (method !== "GET") {
    const csrf = await fetch(apiRoot + "/auth/csrf", { credentials: "include" });
    if (!csrf.ok) throw new Error("Could not verify your session. Please try again.");
    options.headers["X-CSRF-TOKEN"] = (await csrf.json()).token;
  }
  if (body instanceof FormData) {
    options.body = body;
  } else if (body !== undefined) {
    options.headers["Content-Type"] = "application/json";
    options.body = JSON.stringify(body);
  }
  return fetch(apiRoot + path, options);
}

export async function profileRequest(path, method, body) {
  const response = await sessionRequest(path, method, body);
  if (!response.ok) {
    if (response.status === 401) window.location.replace("/signin");
    const messages = {400: "Check your entries. Featured languages must be unique and limited to five.",
      403: "Your account does not have access to this page.",
      404: "Profile not found.", 409: "A profile already exists for this account."};
    const error = new Error(messages[response.status] || "The request failed. Please try again.");
    error.status = response.status;
    throw error;
  }
  return response.status === 204 ? null : response.json();
}
