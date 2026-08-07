import { NextResponse } from "next/server";
import { NextRequest } from "next/server";

export async function POST(request: NextRequest) {
  const body = await request.json();
  console.log(body);
  if (body.type === "song" && (!body.title.trim() || !body.artist.trim())) {
    return NextResponse.json(
      { error: "曲名とアーティスト名を入力してください" },
      { status: 400 },
    );
  } else return NextResponse.json(body);
}
