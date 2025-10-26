import { NextRequest, NextResponse } from "next/server";
import Jwt from "jsonwebtoken";

export async function POST(req: NextRequest) {
  const body = await req.json();

  const username = body.username;
  const password = body.password;

  const userId = 1;
  const token = Jwt.sign(
    {
      userId,
    },
    process.env.JWT_SECRET!
  );

  return NextResponse.json({ token });
}
