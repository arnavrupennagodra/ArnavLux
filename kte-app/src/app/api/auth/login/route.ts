import { NextResponse } from "next/server";
import { getUserByEmail } from "@/lib/db";
import { cookies } from "next/headers";

export async function POST(req: Request) {
    try {
        const { email, password } = await req.json();

        if (!email || !password) {
            return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
        }

        const user = getUserByEmail(email);

        if (!user || user.password !== password) {
            return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });
        }

        // Set a simple cookie to indicate login state
        // In a real app, use JWT or a secure session library
        const cookieStore = await cookies();
        cookieStore.set("auth_token", user.id, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            maxAge: 60 * 60 * 24 * 7, // 1 week
            path: "/",
        });

        // Return user info (excluding password)
        const { password: _, ...userInfo } = user;

        return NextResponse.json({ message: "Login successful", user: userInfo }, { status: 200 });
    } catch (error) {
        console.error("Login error:", error);
        return NextResponse.json({ error: "Internal server error" }, { status: 500 });
    }
}
