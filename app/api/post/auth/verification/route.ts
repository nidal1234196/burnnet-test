import connectMongo from '@/db/mongoose';
import { SendMail } from '@/lib/send_mail';
import { IUser, User } from '@/model/user';
import { NextRequest, NextResponse } from 'next/server';


export async function POST(req: NextRequest) {
    const { email } = await req.json();
    const code = generateCode(6);

    await connectMongo();

    const existingUser: IUser | null = await User.findOneAndUpdate(
        { email: email },
        { tokens: code },
        { new: true }
    )

    if(!existingUser){
        return NextResponse.json('User not found', { status: 500 });
    }

    await SendMail(`Verification code: ${code}`, email, 'Verification code');

    return NextResponse.json('Email sent', { status: 200 });
}

function generateCode(length: any) {
    const characters = '0123456789';
    let token = '';

    for (let i = 0; i < length; i++) {
        const randomIndex = Math.floor(Math.random() * characters.length);
        token += characters.charAt(randomIndex);
    }

    return token;
}