import { NextResponse } from "next/server";

export async function GET() {
  try {
    const res = await fetch(
      "https://ethioblackmarket.com/api/latest-prices?period=daily",
      { next: { revalidate: 60 } }
    );
    const data = await res.json();
    return NextResponse.json(data);
  } catch {
    return NextResponse.json({ error: "Failed to fetch rates" }, { status: 500 });
  }
}
