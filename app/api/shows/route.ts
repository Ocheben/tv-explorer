import { NextResponse, type NextRequest } from "next/server";
import { getShowsPage } from "@/lib/tvmaze/queries";

export async function GET(request: NextRequest) {
  const pageParam = request.nextUrl.searchParams.get("page") ?? "0";
  const page = Number(pageParam);

  if (!Number.isFinite(page) || page < 0) {
    return NextResponse.json({ error: "Invalid page number" }, { status: 400 });
  }

  const shows = await getShowsPage(page);

  return NextResponse.json({ shows });
}
