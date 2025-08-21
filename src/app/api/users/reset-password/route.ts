import { NextRequest, NextResponse } from "next/server";
import User from "@/models/userModel";
import { connectToDB } from "@/dbConfig/dbConfig";
import bcryptjs from "bcryptjs";
import { sendEmail } from "@/helpers/mailer";

connectToDB();

export async function POST(request: NextRequest) {
    try {
        const body = await request.json();
        const {email} = body;
        if (!email) {
            return NextResponse.json({ error: "Email is required" }, { status: 400 });
        }
        const user = await User.findOne({ email });
        if (!user) {
            return NextResponse.json({ error: "User not found" }, { status: 404 });
        }
        await sendEmail(email, "RESET_PASSWORD", user._id.toString());
        return NextResponse.json({ message: "Password reset email sent successfully" }, { status: 200 });


    } catch (error) {
        console.error("Error verifying user:", error);
        return NextResponse.json({ error: "Failed to verify user" }, { status: 500 });
    }
}
