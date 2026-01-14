import { NextResponse } from "next/server";
import { z } from "zod";
import { getShowsPage } from "@/lib/tvmaze/queries";
import type { ShowListItem } from "@/lib/tvmaze/types";

const pageSchema = z.object({
  page: z.coerce.number().int().min(0).default(0),
});

type ShowsRequest = { nextUrl: URL };

export async function GET(request: ShowsRequest) {
  const parseResult = pageSchema.safeParse({
    page: request.nextUrl.searchParams.get("page") ?? undefined,
  });

  if (!parseResult.success) {
    return NextResponse.json({ error: "Invalid page parameter" }, { status: 400 });
  }

  const { page } = parseResult.data;
  const shows: ShowListItem[] = await getShowsPage(page);

  return NextResponse.json(shows);
}
