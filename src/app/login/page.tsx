"use client";

import { useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import axios from "axios";

export default function LoginPage() {
    const searchParams = useSearchParams();
    const role = searchParams.get("role") || "worker";
    const router = useRouter();
    const [mobile, setMobile] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!mobile) {
            setError("Please enter a mobile number");
            return;
        }
        setError("");
        setLoading(true);
        try {
            await axios.post("/api/auth/request-otp", { mobileNumber: mobile, role });
            // After OTP request, navigate to verification page preserving role & mobile
            router.push(`/verify-otp?role=${role}&mobile=${mobile}`);
        } catch (err: any) {
            setError(err?.response?.data?.message || "Failed to request OTP");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-indigo-100 via-purple-50 to-pink-100 dark:from-gray-800 dark:via-gray-900 dark:to-black">
            <div className="w-full max-w-md bg-white/80 dark:bg-gray-800/80 rounded-xl shadow-lg p-8 backdrop-blur-md">
                <h2 className="text-2xl font-semibold text-center mb-6 text-gray-900 dark:text-gray-100">{role === "admin" ? "Admin" : role === "recruiter" ? "Recruiter" : "Job Seeker"} Login</h2>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label htmlFor="mobile" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                            Mobile Number
                        </label>
                        <input
                            id="mobile"
                            type="tel"
                            value={mobile}
                            onChange={(e) => setMobile(e.target.value)}
                            placeholder="e.g. 9876543210"
                            className="w-full rounded-md border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                            required
                        />
                    </div>
                    {error && <p className="text-red-600 text-sm">{error}</p>}
                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full rounded-md bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-2 transition-colors disabled:opacity-50"
                    >
                        {loading ? "Sending OTP..." : "Send OTP"}
                    </button>
                </form>
            </div>
        </div>
    );
}
