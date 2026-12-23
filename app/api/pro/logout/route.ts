import { NextResponse } from "next/server";
import { PRO_COOKIE } from "@/lib/pro-auth";

export async function POST(request: Request) {
  const response = NextResponse.redirect(new URL("/aether/pro", "https://msource-delta.vercel.app"));
  response.cookies.set(PRO_COOKIE, "", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/aether/pro",
    maxAge: 0,
  });
  return response;
}
