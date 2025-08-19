import * as jose from "jose";
import { NextRequest } from "next/server";

export default async function getTokenDataFromToken(request: NextRequest) {
    try {
        const token = request.cookies.get("token")?.value || "";
        if (!token) {
            return null;
        }
        const decodedToken = await jose.jwtVerify(token, new TextEncoder().encode(process.env.SECRET_TOKEN as string));
        return decodedToken.payload.id;
    } catch (error: unknown) {
        const errorMessage = error instanceof Error ? error.message : 'An unknown error occurred';
        console.log("error",errorMessage)
        return null;
    }
}