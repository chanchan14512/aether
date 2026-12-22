import { NextResponse } from "next/server";
import { PRO_COOKIE } from "@/lib/pro-auth";

export async function POST() {
  const response = NextResponse.redirect(new URL("/pro", process.env.NEXT_PUBLIC_SITE_URL || "https://aether-npq7.vercel.app"));
  response.cookies.set(PRO_COOKIE, "", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/pro",
    maxAge: 0,
  });
  return response;
}
