import connectMongo from '@/db/mongoose';
import { IUser, User } from '@/model/user';
import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  try {
    const { email } = await req.json();

    if (!email) {
      return NextResponse.json(
        { success: false, message: 'Email is required' },
        { status: 400 }
      );
    }

    await connectMongo();

    const existingUser: IUser | null = await User.findOne({ email });

    // ❌ User already exists → BLOCK SIGN-UP
    if (existingUser) {
      return NextResponse.json(
        { success: false, message: 'User already exists' },
        { status: 409 } // Conflict
      );
    }

    // ✅ User NOT found → Allow sending verification code for new account
    return NextResponse.json(
      { success: true, message: 'User not found, proceed with verification code' },
      { status: 200 }
    );

  } catch (error) {
    console.error('Error in /api/post/auth/email:', error);
    return NextResponse.json(
      { success: false, message: 'Internal Server Error' },
      { status: 500 }
    );
  }
}
