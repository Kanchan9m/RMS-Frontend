import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import { registerOwner } from "../services/authService";

function OwnerRegister() {

    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        username: "",
        email: "",
        password: "",
        phone: "",
    });

    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);


    const handleChange = (e) => {

        const { name, value } = e.target;

        setFormData((previous) => ({
            ...previous,
            [name]: value,
        }));
    };


    const handleSubmit = async (e) => {

        e.preventDefault();

        setError("");
        setLoading(true);

        try {

            const response = await registerOwner(formData);

            console.log("Registration response:", response);

            navigate(
                `/owner/verify-email?email=${encodeURIComponent(
                    formData.email
                )}`
            );

        } catch (error) {

            console.error(
                "Registration error:",
                error
            );

            if (error.response) {

                setError(
                    error.response.data?.message ||
                    "Registration failed."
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

        <div className="min-h-screen bg-gray-100 flex items-center justify-center px-4 py-8">

            <div className="w-full max-w-md">

                <div className="text-center mb-8">

                    <h1 className="text-3xl font-bold text-gray-900">
                        Restaurant Management
                    </h1>

                    <p className="mt-2 text-gray-500">
                        Create your Owner account
                    </p>

                </div>


                <div className="bg-white rounded-2xl shadow-lg p-8">

                    <h2 className="text-2xl font-semibold text-gray-900">
                        Create Account
                    </h2>

                    <p className="mt-1 text-sm text-gray-500">
                        Register as a restaurant owner
                    </p>


                    {error && (

                        <div className="mt-5 rounded-lg bg-red-50 border border-red-200 px-4 py-3">

                            <p className="text-sm text-red-600">
                                {error}
                            </p>

                        </div>

                    )}


                    <form
                        onSubmit={handleSubmit}
                        className="mt-6 space-y-4"
                    >

                        {/* Username */}

                        <div>

                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Username
                            </label>

                            <input
                                type="text"
                                name="username"
                                value={formData.username}
                                onChange={handleChange}
                                placeholder="Enter username"
                                minLength={3}
                                maxLength={50}
                                required
                                className="w-full px-4 py-3 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
                            />

                        </div>


                        {/* Email */}

                        <div>

                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Email
                            </label>

                            <input
                                type="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                placeholder="Enter email"
                                required
                                className="w-full px-4 py-3 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
                            />

                        </div>


                        {/* Phone */}

                        <div>

                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Phone Number
                            </label>

                            <input
                                type="tel"
                                name="phone"
                                value={formData.phone}
                                onChange={handleChange}
                                placeholder="10 digit phone number"
                                pattern="[0-9]{10}"
                                maxLength={10}
                                required
                                className="w-full px-4 py-3 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
                            />

                        </div>


                        {/* Password */}

                        <div>

                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Password
                            </label>

                            <input
                                type="password"
                                name="password"
                                value={formData.password}
                                onChange={handleChange}
                                placeholder="Create password"
                                minLength={8}
                                maxLength={100}
                                required
                                className="w-full px-4 py-3 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
                            />

                        </div>


                        {/* Submit */}

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full py-3 px-4 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-medium rounded-lg transition"
                        >
                            {loading
                                ? "Creating account..."
                                : "Create Account"}
                        </button>

                    </form>


                    <div className="mt-6 text-center">

                        <p className="text-sm text-gray-500">

                            Already have an account?{" "}

                            <Link
                                to="/login"
                                className="font-medium text-blue-600 hover:text-blue-700"
                            >
                                Sign in
                            </Link>

                        </p>

                    </div>

                </div>

            </div>

        </div>
    );
}

export default OwnerRegister;