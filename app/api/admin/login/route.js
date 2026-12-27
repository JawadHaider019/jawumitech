import { NextResponse } from "next/server";
import {
  ADMIN_COOKIE_NAME,
  getAdminCredentials,
  signAdminSession,
} from "@/lib/adminAuth";

export async function POST(request) {
  try {
    const { email, password } = await request.json();
    const creds = getAdminCredentials();

    if (
      String(email || "").trim().toLowerCase() !== creds.email ||
      String(password || "") !== creds.password
    ) {
      return NextResponse.json(
        { error: "Invalid email or password." },
        { status: 401 }
      );
    }

    const token = signAdminSession(creds.email);
    const response = NextResponse.json({ ok: true, email: creds.email });
    response.cookies.set(ADMIN_COOKIE_NAME, token, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 60 * 60 * 24 * 7,
    });

    return response;
  } catch {
    return NextResponse.json(
      { error: "Invalid login request." },
      { status: 400 }
    );
  }
}
