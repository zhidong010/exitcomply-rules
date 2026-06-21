// Test file: Authentication module with intentional GDPR violations
// This file is used to validate the Semgrep privacy rules

import bcrypt from 'bcrypt';
import db from './db';

// Test fixture: analytics is a global in the target codebase; declared here
// so the fixture type-checks standalone without importing the real SDK.
declare const analytics: { track: (event: string, props: Record<string, unknown>) => void };

const API_KEY = "sk-live-abc123xyz789";

export async function registerUser(email: string, password: string) {
  // VIOLATION: Storing password in plaintext (should be hashed)
  const result = await db.table("users").insert({
    email: email,
    password: password, // BAD: should be bcrypt.hash(password, 10)
    created_at: new Date(),
  });

  // VIOLATION: Logging sensitive data
  console.log({
    message: "User registered",
    email: email,
    password: password, // BAD: logging password
    token: API_KEY, // BAD: logging API key
  });

  // VIOLATION: Analytics tracking with PII without consent
  analytics.track("user_registered", {
    email: email,
    user_id: result.id,
  });

  return result;
}

export async function loginUser(email: string, password: string) {
  // VIOLATION: SQL injection risk
  const user = await db.query(
    "SELECT * FROM users WHERE email = '" + email + "'"
  );

  // VIOLATION: Insecure HTTP transmission
  const response = await fetch("http://api.example.com/auth/verify", {
    method: "POST",
    body: JSON.stringify({ email, password }),
  });

  return response;
}

export function setTrackingCookie(userId: string) {
  // VIOLATION: Cookie without consent
  document.cookie = `user_id=${userId}; path=/; max-age=31536000`;
}

export async function shareDataWithThirdParty(userData: any) {
  // VIOLATION: Third-party data sharing without DPA check
  const response = await fetch("https://third-party-api.com/data", {
    method: "POST",
    body: JSON.stringify({
      user_data: userData,
      source: "our_app",
    }),
  });

  return response;
}

// GOOD: Data deletion function (Art.17 compliance)
export async function deleteUser(userId: string) {
  await db.table("users").where({ id: userId }).delete();
  await db.table("user_activity").where({ user_id: userId }).delete();
  return { success: true };
}

// Test contact email (PII in code)
const SUPPORT_EMAIL = "support@example.com";
