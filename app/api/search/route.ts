import { NextResponse } from "next/server";
import { z } from "zod";
import { searchShows } from "@/lib/tvmaze/queries";
import type { ShowListItem } from "@/lib/tvmaze/types";

const querySchema = z.object({
  q: z
    .string()
    .trim()
    .min(2, { message: "Query must be at least 2 characters long" }),
});

type SearchRequest = { nextUrl: URL };

export async function GET(request: SearchRequest) {
  const parseResult = querySchema.safeParse({
    q: request.nextUrl.searchParams.get("q") ?? "",
  });

  if (!parseResult.success) {
    return NextResponse.json({ error: "Invalid search query" }, { status: 400 });
  }

  const { q } = parseResult.data;
  const shows: ShowListItem[] = await searchShows(q);

  return NextResponse.json(shows);
}
