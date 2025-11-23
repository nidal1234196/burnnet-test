import { NextRequest, NextResponse } from 'next/server';
import bcrypt from 'bcryptjs'
import { IUser, User } from '@/model/user';
import connectMongo from '@/db/mongoose';
import { generateCode } from '@/hooks/token';


export async function POST(req: NextRequest) {
    const {email, password} = await req.json();

    await connectMongo();

    const selectedUser: IUser | null = await User.findOne({ email: email })

    if (!selectedUser) {
        return NextResponse.json('User not found', { status: 500 });
    } else if (selectedUser && selectedUser.password) {

        const checkPass = await bcrypt.compare(password, selectedUser.password);
        if (checkPass) {
            return NextResponse.json("matched", { status: 200 });

        } else {
            return NextResponse.json('Password is invalid', { status: 500 });
        }

    } 

}