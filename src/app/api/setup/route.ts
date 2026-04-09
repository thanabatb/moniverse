import { NextResponse } from "next/server";

import { getSetupProfile, saveSetupProfile } from "@/lib/setup/repository";
import { setupDraftSchema } from "@/lib/validations/setup";

export async function GET() {
  try {
    const profile = await getSetupProfile();
    return NextResponse.json({ profile });
  } catch (error) {
    return NextResponse.json(
      {
        message:
          error instanceof Error ? error.message : "Failed to load setup profile.",
      },
      { status: 500 },
    );
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = setupDraftSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { message: parsed.error.issues[0]?.message ?? "Invalid setup payload." },
        { status: 400 },
      );
    }

    const result = await saveSetupProfile(parsed.data);

    if (!result.ok) {
      return NextResponse.json({ message: result.message }, { status: 500 });
    }

    return NextResponse.json({ ok: true });
  } catch (error) {
    return NextResponse.json(
      {
        message: error instanceof Error ? error.message : "Failed to save setup.",
      },
      { status: 500 },
    );
  }
}
