import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";

import {
    verifyOwnerEmail,
    resendVerificationOtp,
} from "../services/authService";

function OwnerVerifyEmail() {

    const location = useLocation();
    const navigate = useNavigate();

    const params = new URLSearchParams(
        location.search
    );

    const email = params.get("email") || "";

    const [otp, setOtp] = useState("");

    const [message, setMessage] = useState("");
    const [error, setError] = useState("");

    const [loading, setLoading] = useState(false);


    const handleVerify = async (e) => {

        e.preventDefault();

        setMessage("");
        setError("");
        setLoading(true);

        try {

            const response = await verifyOwnerEmail(
                email,
                otp
            );

            setMessage(
                response.message ||
                "Email verified successfully."
            );

            setTimeout(() => {
                navigate("/login");
            }, 1500);

        } catch (error) {

            setError(
                error.response?.data?.message ||
                "Invalid or expired OTP."
            );

        } finally {

            setLoading(false);
        }
    };


    const handleResend = async () => {

        setMessage("");
        setError("");

        try {

            const response =
                await resendVerificationOtp(email);

            setMessage(
                response.message ||
                "OTP sent successfully."
            );

        } catch (error) {

            setError(
                error.response?.data?.message ||
                "Unable to resend OTP."
            );
        }
    };


    return (

        <div className="min-h-screen bg-gray-100 flex items-center justify-center px-4">

            <div className="w-full max-w-md">

                <div className="bg-white rounded-2xl shadow-lg p-8">

                    <h1 className="text-2xl font-bold text-gray-900">
                        Verify Your Email
                    </h1>

                    <p className="mt-2 text-sm text-gray-500">
                        Enter the OTP sent to:
                    </p>

                    <p className="mt-1 font-medium text-gray-800">
                        {email}
                    </p>


                    {error && (

                        <div className="mt-5 bg-red-50 border border-red-200 rounded-lg p-3">
                            <p className="text-sm text-red-600">
                                {error}
                            </p>
                        </div>

                    )}


                    {message && (

                        <div className="mt-5 bg-green-50 border border-green-200 rounded-lg p-3">
                            <p className="text-sm text-green-600">
                                {message}
                            </p>
                        </div>

                    )}


                    <form
                        onSubmit={handleVerify}
                        className="mt-6 space-y-5"
                    >

                        <div>

                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Verification Code
                            </label>

                            <input
                                type="text"
                                value={otp}
                                onChange={(e) =>
                                    setOtp(e.target.value)
                                }
                                placeholder="Enter OTP"
                                maxLength={6}
                                required
                                className="w-full px-4 py-3 text-center tracking-widest text-lg border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
                            />

                        </div>


                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full py-3 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-medium rounded-lg"
                        >
                            {loading
                                ? "Verifying..."
                                : "Verify Email"}
                        </button>

                    </form>


                    <button
                        type="button"
                        onClick={handleResend}
                        className="w-full mt-4 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
                    >
                        Resend OTP
                    </button>


                    <div className="mt-6 text-center">

                        <Link
                            to="/login"
                            className="text-sm text-blue-600 hover:text-blue-700"
                        >
                            Back to Login
                        </Link>

                    </div>

                </div>

            </div>

        </div>
    );
}

export default OwnerVerifyEmail;