import {connectToDB} from "@/dbConfig/dbConfig";
import User from "@/models/userModel";
import { NextRequest, NextResponse } from "next/server";
import bcryptjs from "bcryptjs";
import { sendEmail } from "@/helpers/mailer";

connectToDB();

export async function POST(request: NextRequest) {
    try {
        const requestBody = await request.json();
        const { name, email, password } = requestBody;
        console.log(requestBody)
        const requiredFields = [name, email, password];
        requiredFields.forEach((field) => {
            if (!field) {
                return NextResponse.json({ error: `${field} is required` }, { status: 400 });
            }
        })
        const user = await User.findOne({ email });
        if (user) {
            return NextResponse.json({ error: "User already exists" }, { status: 400 });
        }
        const salt = await bcryptjs.genSalt(10);
        const hashedPassword = await bcryptjs.hash(password, salt);
        const newUser = new User({ name, email, password: hashedPassword });
        const savedUser = await newUser.save();
        //send verification email
        await sendEmail(email, "VERIFY_EMAIL", savedUser._id.toString());
        console.log(savedUser)
        return NextResponse.json({ message: "User created successfully", savedUser }, { status: 201 });


    } catch (error: unknown) {
        return NextResponse.json({ error: error instanceof Error ? error.message : 'An unknown error occurred' }, { status: 500 });
    }
}