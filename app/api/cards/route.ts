import { NextRequest, NextResponse } from "next/server";
import { nanoid } from "nanoid";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const cardId = nanoid(10);
    
    // TODO: Save to database when ready
    // For now, just return the generated ID
    
    return NextResponse.json({ cardId });
  } catch (error) {
    console.error("Error creating card:", error);
    return NextResponse.json({ error: "Failed to create card" }, { status: 500 });
  }
}
