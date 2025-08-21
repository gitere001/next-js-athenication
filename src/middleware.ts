import { NextRequest, NextResponse } from "next/server";
import * as jose from "jose";

// Define public and protected routes
const PUBLIC_ROUTES = ["/login", "/signup", "/verification-sent", "/verify-email"];
const PROTECTED_ROUTES = ["/profile", "/home"];
const PROTECTED_API_ROUTES = ["/api/users/profile"];

export async function middleware(request: NextRequest) {
    const { pathname } = request.nextUrl;
    const token = request.cookies.get("token")?.value;

    // Check if user is trying to access a public route while authenticated
    if (PUBLIC_ROUTES.some(route => pathname.startsWith(route))) {
        if (token) {
            try {
                await jose.jwtVerify(token, new TextEncoder().encode(process.env.SECRET_TOKEN as string));
                // If token is valid, redirect to home
                return NextResponse.redirect(new URL("/home", request.url));
            } catch (error) {
                // Token is invalid, clear it and let them proceed to public route
                const response = NextResponse.next();
                response.cookies.delete("token");
                return response;
            }
        }
        return NextResponse.next();
    }

    // Handle protected pages
    if (PROTECTED_ROUTES.some(route => pathname.startsWith(route))) {
        if (!token) {
            return NextResponse.redirect(new URL("/login", request.url));
        }

        try {
            await jose.jwtVerify(token, new TextEncoder().encode(process.env.SECRET_TOKEN as string));
            return NextResponse.next();
        } catch (error: unknown) {
            const response = NextResponse.redirect(new URL("/login", request.url));
            response.cookies.delete("token");
            return response;
        }
    }

    // Handle protected API routes
    if (PROTECTED_API_ROUTES.some(route => pathname.startsWith(route))) {
        if (!token) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        }

        try {
            await jose.jwtVerify(token, new TextEncoder().encode(process.env.SECRET_TOKEN as string));
            return NextResponse.next();
        } catch (error: unknown) {
            const errorMessage = error instanceof Error ? error.message : 'Invalid token';
            return NextResponse.json({ error: errorMessage }, { status: 401 });
        }
    }

    // For all other routes, continue
    return NextResponse.next();
}

export const config = {
    matcher: [
        "/login",
        "/signup",
        "/profile/:path*",
        "/home/:path*",
        "/api/users/profile/:path*",
    ],
};