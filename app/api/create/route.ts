import connectMongo from "@/db/mongoose";
import { IUser, User } from "@/model/user";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const { fullName, email }: { fullName: string; email: string } = await req.json();

    // Validate input
    if (!fullName || !email) {
      return NextResponse.json(
        { success: false, message: "Full name and email are required" },
        { status: 400 }
      );
    }

    await connectMongo();

    const existingUser: IUser | null = await User.findOne({ email });

    if (existingUser) {
      return NextResponse.json(
        { success: false, message: "User already exists" },
        { status: 409 }
      );
    }

    const newUser = await User.create({
      fullName,
      email,
    });

    return NextResponse.json(
      { success: true, message: "Account created", userId: newUser._id },
      { status: 201 }
    );
  } catch (error) {
    console.error("Error in create user API:", error);
    return NextResponse.json(
      { success: false, message: "Internal Server Error" },
      { status: 500 }
    );
  }
}
