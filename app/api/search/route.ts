import { NextResponse, type NextRequest } from "next/server";
import { searchShows } from "@/lib/tvmaze/queries";

export async function GET(request: NextRequest) {
  const query = (request.nextUrl.searchParams.get("query") ?? "").trim();

  if (query.length < 2) {
    return NextResponse.json({ shows: [] });
  }

  const shows = await searchShows(query);

  return NextResponse.json({ shows });
}
