import connectMongo from "@/db/mongoose";
import { User } from "@/model/user";
import bcrypt from "bcryptjs";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const body: { email: string; password: string } = await req.json();

  await connectMongo();

  const hashedPassword = await bcrypt.hash(body.password, 12);
  
  console.log(body)


  await User.findOneAndUpdate(
    { email: body.email },
    { password: hashedPassword },
    { new: true }
  );

  return NextResponse.json({ message: "Password updated successfully" }, { status: 200 });
}
