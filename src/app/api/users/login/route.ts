import {connectToDB} from "@/dbConfig/dbConfig";
import User from "@/models/userModel";
import { NextRequest, NextResponse } from "next/server";
import bcryptjs from "bcryptjs";
import jwt from "jsonwebtoken";

connectToDB();

export async function POST(request: NextRequest) {
    try {
        const requestBody = await request.json();
        const { email, password } = requestBody;
        console.log(requestBody)
        const requiredFields = [email, password];
        requiredFields.forEach((field) => {
            if (!field) {
                return NextResponse.json({ error: `${field} is required` }, { status: 400 });
            }
        })
        const user = await User.findOne({ email });
        if (!user) {
            return NextResponse.json({ error: "User not found" }, { status: 404 });
        }
        const isPasswordCorrect = await bcryptjs.compare(password, user.password);
        if (!isPasswordCorrect) {
            return NextResponse.json({ error: "Invalid password" }, { status: 401 });
        }
        const tokenData = {
            id: user._id,
            name: user.name,
            email: user.email,
        }
        const token = jwt.sign(tokenData, process.env.SECRET_TOKEN as string, { expiresIn: "1d" });
        const response = NextResponse.json({ message: "User logged in successfully", user }, { status: 200 });
        response.cookies.set("token", token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "strict",
            maxAge: 60 * 60 * 24,
        });
        return response;
    } catch (error: unknown) {
        const errorMessage = error instanceof Error ? error.message : 'An unknown error occurred';
        return NextResponse.json({ error: errorMessage }, { status: 500 });
    }
}
