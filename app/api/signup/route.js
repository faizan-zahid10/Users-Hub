import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

const filePath = path.join(process.cwd(), "data", "users.json");

export async function POST(req) {
    const { name, email, password } = await req.json();

    if (!name || !email || !password) {
        return NextResponse.json(
            { message: "All fields are required" },
            { status: 400 }
        );
    }

    let users = JSON.parse(fs.readFileSync(filePath, "utf-8"));

    if (users.find(u => u.email === email)) {
        return NextResponse.json({ message: "User already exists" }, { status: 400 });
    }

    users.push({ name, email, password });
    fs.writeFileSync(filePath, JSON.stringify(users, null, 2));

    return NextResponse.json({ message: "Signup successful" });
}
