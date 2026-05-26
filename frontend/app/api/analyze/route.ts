import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const data = await req.formData();

    const file = data.get("file") as File | null;
    const jobRole = data.get("jobRole") as string | null;

    if (!file || !jobRole) {
      return NextResponse.json(
        { error: "Missing file or jobRole" },
        { status: 400 }
      );
    }

    const formData = new FormData();

    formData.append("file", file);
    formData.append("jobRole", jobRole);

    const response = await fetch(
      "http://127.0.0.1:8000/resume/upload",
      {
        method: "POST",
        body: formData,
      }
    );

    const text = await response.text();

    // console.log("RAW BACKEND RESPONSE:", text);

    let result;

    try {
      result = JSON.parse(text);

    } catch {
      return NextResponse.json(
        { error: "Invalid JSON from FastAPI" },
        { status: 500 }
      );
    }

    return NextResponse.json(result);

  } catch (error) {
    console.error("API ERROR:", error);

    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}