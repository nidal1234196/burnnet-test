import connectMongo from '@/db/mongoose';
import { IUser, User } from '@/model/user';
import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  try {
    const { email, code } = await req.json();

    if (!email || !code) {
      return NextResponse.json(
        { status: 'error', message: 'Email and code are required' },
        { status: 400 }
      );
    }

    await connectMongo();

    const existingUser: IUser | null = await User.findOne({ email });

    if (!existingUser) {
      return NextResponse.json(
        { status: 'not_found', message: 'User not found' },
        { status: 404 }
      );
    }

    if (existingUser.tokens === code) {
      return NextResponse.json(
        { status: 'verified', message: 'Verification successful' },
        { status: 200 }
      );
    } else {
      return NextResponse.json(
        { status: 'invalid', message: 'Invalid verification code' },
        { status: 401 }
      );
    }
  } catch (error) {
    console.error('Verification API error:', error);
    return NextResponse.json(
      { status: 'error', message: 'Internal server error' },
      { status: 500 }
    );
  }
}
