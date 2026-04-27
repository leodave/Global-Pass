import { NextRequest, NextResponse } from "next/server";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080";

async function proxy(req: NextRequest) {
  const { pathname, search } = new URL(req.url);
  const backendPath = pathname.replace("/api/proxy", "");
  const url = `${API_URL}${backendPath}${search}`;

  const contentType = req.headers.get("content-type") || "";
  const isMultipart = contentType.includes("multipart/form-data");

  const headers: Record<string, string> = {};
  if (contentType && !isMultipart) headers["Content-Type"] = contentType;
  if (isMultipart) headers["Content-Type"] = contentType;
  const auth = req.headers.get("authorization");
  if (auth) headers["Authorization"] = auth;

  let body: BodyInit | undefined;
  if (req.method !== "GET" && req.method !== "HEAD") {
    body = isMultipart ? Buffer.from(await req.arrayBuffer()) : await req.text();
  }

  const res = await fetch(url, { method: req.method, headers, body });
  const data = await res.arrayBuffer();

  const responseHeaders: Record<string, string> = {
    "Content-Type": res.headers.get("Content-Type") || "application/json",
  };
  const disposition = res.headers.get("Content-Disposition");
  if (disposition) responseHeaders["Content-Disposition"] = disposition;

  return new NextResponse(data, {
    status: res.status,
    headers: responseHeaders,
  });
}

export async function GET(req: NextRequest) { return proxy(req); }
export async function POST(req: NextRequest) { return proxy(req); }
export async function PUT(req: NextRequest) { return proxy(req); }
export async function DELETE(req: NextRequest) { return proxy(req); }
