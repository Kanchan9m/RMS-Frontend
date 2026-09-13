import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import { loginUser } from "../services/authService";
import { useAuth } from "../context/AuthContext";

function Login() {

    const navigate = useNavigate();
    const { login } = useAuth();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);


    const handleSubmit = async (e) => {

        e.preventDefault();

        setError("");
        setLoading(true);

        try {

            const response = await loginUser(
                email,
                password
            );

            console.log("Login response:", response);

            if (response.role !== "ROLE_OWNER") {

                setError(
                    "You are not authorized to access the Owner panel."
                );

                return;
            }

            login(response);

            navigate("/owner/dashboard");

        } catch (error) {

            console.error("Login error:", error);

            if (error.response) {

                setError(
                    error.response.data?.message ||
                    "Invalid email or password"
                );

            } else {

                setError(
                    "Unable to connect to the server."
                );
            }

        } finally {

            setLoading(false);
        }
    };


    return (

        <div className="min-h-screen bg-gray-100 flex items-center justify-center px-4">

            <div className="w-full max-w-md">

                {/* Header */}

                <div className="text-center mb-8">

                    <h1 className="text-3xl font-bold text-gray-900">
                        Restaurant Management
                    </h1>

                    <p className="mt-2 text-gray-500">
                        Owner Portal
                    </p>

                </div>


                {/* Login Card */}

                <div className="bg-white rounded-2xl shadow-lg p-8">

                    <h2 className="text-2xl font-semibold text-gray-900">
                        Welcome Back
                    </h2>

                    <p className="mt-1 text-sm text-gray-500">
                        Sign in to manage your restaurant
                    </p>


                    {/* Error */}

                    {error && (

                        <div className="mt-5 rounded-lg bg-red-50 border border-red-200 px-4 py-3">

                            <p className="text-sm text-red-600">
                                {error}
                            </p>

                        </div>

                    )}


                    {/* Form */}

                    <form
                        onSubmit={handleSubmit}
                        className="mt-6 space-y-5"
                    >

                        {/* Email */}

                        <div>

                            <label
                                htmlFor="email"
                                className="block text-sm font-medium text-gray-700 mb-2"
                            >
                                Email
                            </label>

                            <input
                                id="email"
                                type="email"
                                value={email}
                                onChange={(e) =>
                                    setEmail(e.target.value)
                                }
                                placeholder="Enter your email"
                                required
                                className="w-full px-4 py-3 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                            />

                        </div>


                        {/* Password */}

                        <div>

                            <div className="flex items-center justify-between mb-2">

                                <label
                                    htmlFor="password"
                                    className="block text-sm font-medium text-gray-700"
                                >
                                    Password
                                </label>

                                <Link
                                    to="/forgot-password"
                                    className="text-sm text-blue-600 hover:text-blue-700"
                                >
                                    Forgot password?
                                </Link>

                            </div>

                            <input
                                id="password"
                                type="password"
                                value={password}
                                onChange={(e) =>
                                    setPassword(e.target.value)
                                }
                                placeholder="Enter your password"
                                required
                                className="w-full px-4 py-3 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                            />

                        </div>


                        {/* Login Button */}

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full py-3 px-4 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-medium rounded-lg transition"
                        >
                            {loading
                                ? "Signing in..."
                                : "Sign In"}
                        </button>

                    </form>


                    {/* Register */}

                    <div className="mt-6 text-center">

                        <p className="text-sm text-gray-500">

                            Don't have an account?{" "}

                            <Link
                                to="/owner/register"
                                className="font-medium text-blue-600 hover:text-blue-700"
                            >
                                Create an account
                            </Link>

                        </p>

                    </div>

                </div>

            </div>

        </div>
    );
}

export default Login;