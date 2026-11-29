import { cookies } from "next/headers";

const SESSION_COOKIE = "nn_admin_session";
const SESSION_MAX_AGE = 60 * 60 * 8; // 8 hours

function getCredentials() {
  const username = process.env.ADMIN_USERNAME;
  const password = process.env.ADMIN_PASSWORD;
  if (!username || !password) {
    return null;
  }
  return { username, password };
}

// Simple token: base64 of username:timestamp:hash
function generateToken(username: string): string {
  const timestamp = Date.now().toString();
  const payload = `${username}:${timestamp}`;
  return Buffer.from(payload).toString("base64");
}

function validateToken(token: string): boolean {
  try {
    const decoded = Buffer.from(token, "base64").toString("utf-8");
    const [, timestampStr] = decoded.split(":");
    const timestamp = parseInt(timestampStr, 10);
    const now = Date.now();
    // Token valid for SESSION_MAX_AGE
    return now - timestamp < SESSION_MAX_AGE * 1000;
  } catch {
    return false;
  }
}

export async function login(
  username: string,
  password: string
): Promise<boolean> {
  const creds = getCredentials();
  if (!creds) return false;

  if (username === creds.username && password === creds.password) {
    const token = generateToken(username);
    const cookieStore = await cookies();
    cookieStore.set(SESSION_COOKIE, token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: SESSION_MAX_AGE,
      path: "/",
    });
    return true;
  }

  return false;
}

export async function logout(): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.delete(SESSION_COOKIE);
}

export async function isAuthenticated(): Promise<boolean> {
  const creds = getCredentials();
  if (!creds) return false;

  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE)?.value;
  if (!token) return false;

  return validateToken(token);
}
