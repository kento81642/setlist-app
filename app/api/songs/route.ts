import { NextResponse } from "next/server";

export async function POST() {
  return await NextResponse.json({ ok: true });
}
