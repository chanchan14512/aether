import { NextRequest, NextResponse } from "next/server";
import { createProSession, passwordMatches, PRO_COOKIE } from "@/lib/pro-auth";

export const runtime = "nodejs";

export async function POST(request: NextRequest) {
  let body: { password?: unknown };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Enter the access password." }, { status: 400 });
  }

  if (typeof body.password !== "string" || !passwordMatches(body.password)) {
    return NextResponse.json({ error: "That password is not correct." }, { status: 401 });
  }

  try {
    const session = createProSession();
    const response = NextResponse.json({ ok: true });
    response.cookies.set(PRO_COOKIE, session.value, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      path: "/aether/pro",
      maxAge: session.maxAge,
    });
    return response;
  } catch {
    return NextResponse.json(
      { error: "Access has not been configured yet. Please try again later." },
      { status: 503 }
    );
  }
}
