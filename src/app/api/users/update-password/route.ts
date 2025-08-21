import { NextRequest, NextResponse } from "next/server";
import User from "@/models/userModel";
import { connectToDB } from "@/dbConfig/dbConfig";
import bcryptjs from "bcryptjs";

connectToDB();

export async function POST(request: NextRequest) {
    try {
        const body = await request.json();
        const { newPassword, token } = body;

        if (!newPassword || !token) {
            return NextResponse.json({ error: "Password and token are required" }, { status: 400 });
        }

        const user = await User.findOne({ forgotPasswordToken: token, forgotPasswordTokenExpiry: { $gt: Date.now() } });
        if (!user) {
            return NextResponse.json({ error: "User not found" }, { status: 404 });
        }
        const hashedPassword = await bcryptjs.hash(newPassword, 10);



        user.password = hashedPassword;
        user.forgotPasswordToken = undefined;
        user.forgotPasswordTokenExpiry = undefined;
        await user.save();


        return NextResponse.json({ message: "Password updated successfully" }, { status: 200 });
    } catch (error) {
        console.error("Error updating password:", error);
        return NextResponse.json({ error: "Failed to update password" }, { status: 500 });
    }
}
