import { NextRequest, NextResponse } from "next/server";
import getTokenDataFromToken from "@/helpers/getTokenDataFromToken";
import User from "@/models/userModel";
import { connectToDB } from "@/dbConfig/dbConfig";

connectToDB();

export async function GET(request: NextRequest) {
    try {
        const userId = await getTokenDataFromToken(request);
        ;
        if (!userId) {
            return NextResponse.json({message: "Unauthorized" }, { status: 401 });
        }
        const user = await User.findById(userId).select("-password");
      
        if (!user) {
            return NextResponse.json({message: "User not found" }, { status: 404 });
        }
        return NextResponse.json({message: "User found", data: user }, { status: 200 });
    } catch (error: unknown) {
        console.log(error);
        const errorMessage = error instanceof Error ? error.message : 'An unknown error occurred';
        return NextResponse.json({message: errorMessage }, { status: 500 });
    }
}