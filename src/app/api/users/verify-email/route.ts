import { NextRequest, NextResponse } from "next/server";
import { sendEmail } from "@/helpers/mailer";
import User from "@/models/userModel";
import { connectToDB } from "@/dbConfig/dbConfig";

connectToDB();

export async function POST(request: NextRequest) {
    try {
        const body = await request.json();
        const {token} = body;
        if (!token) {
            return NextResponse.json({ error: "Token is required" }, { status: 400 });
        }
        const user = await User.findOne({ verificationToken: token, verificationTokenExpiry: { $gt: Date.now() } });
        if (!user) {
            return NextResponse.json({ error: "User not found" }, { status: 404 });
        }
        user.isVerified = true;
        user.verificationToken = undefined;
        user.verificationTokenExpiry = undefined;
        await user.save();
        return NextResponse.json({ message: "User verified successfully" }, { status: 200 });
    } catch (error) {
        console.error("Error verifying user:", error);
        return NextResponse.json({ error: "Failed to verify user" }, { status: 500 });
    }
}