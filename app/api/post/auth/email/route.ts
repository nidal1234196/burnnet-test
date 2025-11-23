import connectMongo from '@/db/mongoose';
import { IUser, User } from '@/model/user';
import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  try {
    const { email } = await req.json();
    await connectMongo();

    const existingUser: IUser | null = await User.findOne({ email });

    if (!existingUser) {
      return NextResponse.json(
        { success: false, message: 'User not found' },
        { status: 404 }
      );
    }


    // ✅ Valid user found — proceed with verification step on client side
    return NextResponse.json(
      { success: true, message: 'User verified, proceed to verification code' },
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
