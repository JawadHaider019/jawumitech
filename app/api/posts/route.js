import { NextResponse } from "next/server";
import { getAuthenticatedAdmin } from "@/lib/adminAuth";
import { createPost, readPosts } from "@/lib/posts";

export async function GET() {
  const posts = await readPosts();
  return NextResponse.json({ posts });
}

export async function POST(request) {
  const admin = await getAuthenticatedAdmin();
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await request.json();
    if (!body?.title || !body?.excerpt) {
      return NextResponse.json(
        { error: "Title and excerpt are required." },
        { status: 400 }
      );
    }

    const post = await createPost(body);
    return NextResponse.json({ ok: true, post }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Unable to create post." },
      { status: 500 }
    );
  }
}
