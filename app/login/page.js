"use client";
import React from 'react'
import { useState } from "react";
import Link from "next/link";
import { useRouter } from 'next/navigation';

const page = () => {
    const [formData, setFormData] = useState({ email: "", password: "" });
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");
    const router = useRouter();

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.type === "email" ? "email" : "password"]: e.target.value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setSuccess("");

        try {
            const res = await fetch("/api/login", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(formData),
            });

            const data = await res.json();

            if (!res.ok) {
                setError(data.message);
            } else {
                setSuccess("Login successful!");
                localStorage.setItem("loggedInUser", JSON.stringify(data.user));
                // window.location.href = "/";
                router.push('/'); 
            }
        } catch (err) {
            setError("Error occured");
        }
    };

    return (
        <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-blue-100 via-white to-blue-50">
            <div className="bg-white/80 backdrop-blur-sm p-10 rounded-2xl shadow-xl w-full max-w-md">

                <h1 className="text-3xl font-extrabold text-center text-blue-600">
                    Login
                </h1>

                <form className="mt-8 space-y-5" onSubmit={handleSubmit}>
                    <div>
                        <label className="block text-sm font-medium text-gray-600">Email</label>
                        <input
                            type="email"
                            placeholder="Enter your email"
                            value={formData.email}
                            onChange={handleChange}
                            required
                            className="mt-1 w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-400 focus:outline-none"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-600">Password</label>
                        <input
                            type="password"
                            placeholder="Enter your password"
                            value={formData.password}
                            onChange={handleChange}
                            required
                            className="mt-1 w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-400 focus:outline-none"
                        />
                    </div>

                    <button className="w-full bg-blue-600 text-white py-2 rounded-lg font-semibold hover:bg-blue-700 transition">
                        Login
                    </button>
                </form>

                {error && <p className="text-red-500 mt-3 text-center">{error}</p>}
                {success && <p className="text-green-600 mt-3 text-center">{success}</p>}

                <p className="text-center text-gray-500 mt-6">
                    Don’t have an account?{" "}
                    <Link href="/signup" className="text-blue-600 font-semibold hover:underline">
                        Sign Up
                    </Link>
                </p>
            </div>
        </div>
    )
}

export default page
