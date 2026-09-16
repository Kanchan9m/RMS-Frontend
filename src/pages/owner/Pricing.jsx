import { useState } from "react";
import { Check } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";

import {
    createPremiumSubscription,
    verifyRazorpayPayment
} from "../../services/restaurantService";

const plans = [
    {
        name: "Free",
        key: "FREE",
        price: "₹0",
        period: "/month",
        description: "Perfect for getting started.",
        restaurantLimit: "Up to 3 Restaurants",
        features: [
            "Up to 3 Restaurants",
            "10 Staff Members",
            "Basic Menu Management",
            "Basic Reports"
        ]
    },
    {
        name: "Premium",
        key: "PREMIUM",
        price: "₹999",
        period: "/month",
        description: "For growing restaurant businesses.",
        restaurantLimit: "Up to 10 Restaurants",
        features: [
            "Up to 10 Restaurants",
            "25 Staff Members",
            "Advanced Menu Management",
            "Advanced Reports",
            "Priority Support"
        ],
        popular: true
    },
    {
        name: "Enterprise",
        key: "ENTERPRISE",
        price: "Custom",
        period: "",
        description: "For large restaurant businesses.",
        restaurantLimit: "Unlimited Restaurants",
        features: [
            "Unlimited Restaurants",
            "Unlimited Staff",
            "Advanced Menu Management",
            "Advanced Reports",
            "Dedicated Support"
        ]
    }
];

function Pricing() {

    const navigate = useNavigate();

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const loadRazorpayScript = () => {
        return new Promise((resolve) => {

            const existingScript =
                document.querySelector(
                    'script[src="https://checkout.razorpay.com/v1/checkout.js"]'
                );

            if (existingScript) {
                resolve(true);
                return;
            }

            const script =
                document.createElement("script");

            script.src =
                "https://checkout.razorpay.com/v1/checkout.js";

            script.onload = () => resolve(true);

            script.onerror = () => resolve(false);

            document.body.appendChild(script);
        });
    };

    const handlePremiumUpgrade = async () => {

        try {

            setLoading(true);
            setError("");

            // Load Razorpay Checkout
            const razorpayLoaded =
                await loadRazorpayScript();

            if (!razorpayLoaded) {

                setError(
                    "Unable to load Razorpay Checkout."
                );

                return;
            }

            // Create subscription from backend
            const subscription =
                await createPremiumSubscription();

            const options = {

                key: subscription.keyId,

                subscription_id:
                    subscription.subscriptionId,

                name: "Restaurant Management System",

                description:
                    "Premium Plan - ₹999/month",

                handler: async function (response) {

                    try {

                        setLoading(true);

                        await verifyRazorpayPayment({

                            razorpayPaymentId:
                                response.razorpay_payment_id,

                            razorpaySubscriptionId:
                                response.razorpay_subscription_id,

                            razorpaySignature:
                                response.razorpay_signature
                        });

                        alert(
                            "Premium subscription activated successfully!"
                        );

                        navigate("/owner/dashboard");

                    } catch (error) {

                        console.error(
                            "Payment verification failed:",
                            error
                        );

                        setError(
                            error.response?.data?.message ||
                            "Payment verification failed."
                        );

                    } finally {

                        setLoading(false);
                    }
                },

                modal: {

                    ondismiss: function () {

                        setLoading(false);

                        console.log(
                            "Razorpay Checkout closed by user"
                        );
                    }
                },

                theme: {
                    color: "#2563eb"
                }
            };

            const razorpay =
                new window.Razorpay(options);

            razorpay.on(
                "payment.failed",
                function (response) {

                    console.error(
                        "Razorpay payment failed:",
                        response.error
                    );

                    setError(
                        response.error?.description ||
                        "Payment failed. Please try again."
                    );

                    setLoading(false);
                }
            );

            razorpay.open();

        } catch (error) {

            console.error(
                "Premium subscription failed:",
                error
            );

            setError(
                error.response?.data?.message ||
                "Unable to start Premium subscription."
            );

            setLoading(false);
        }
    };

    return (
        <div className="p-4 sm:p-6 lg:p-8">

            <div className="max-w-7xl mx-auto">

                <div className="text-center mb-10">

                    <h1 className="text-3xl font-bold text-gray-900">
                        Choose Your Plan
                    </h1>

                    <p className="mt-2 text-gray-600">
                        Select the plan that best fits your restaurant business.
                    </p>

                </div>

                {error && (
                    <div className="max-w-2xl mx-auto mb-6 p-4 bg-red-50 border border-red-200 text-red-700 rounded-lg">
                        {error}
                    </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

                    {plans.map((plan) => (

                        <div
                            key={plan.key}
                            className={`relative bg-white rounded-2xl border p-6 shadow-sm ${
                                plan.popular
                                    ? "border-blue-500 shadow-md"
                                    : "border-gray-200"
                            }`}
                        >

                            {plan.popular && (
                                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                                    <span className="px-3 py-1 text-xs font-semibold bg-blue-600 text-white rounded-full">
                                        Most Popular
                                    </span>
                                </div>
                            )}

                            <h2 className="text-xl font-bold text-gray-900">
                                {plan.name}
                            </h2>

                            <p className="mt-2 text-sm text-gray-500">
                                {plan.description}
                            </p>

                            <div className="mt-6">

                                <span className="text-4xl font-bold text-gray-900">
                                    {plan.price}
                                </span>

                                <span className="text-gray-500">
                                    {plan.period}
                                </span>

                            </div>

                            <p className="mt-4 font-medium text-gray-700">
                                {plan.restaurantLimit}
                            </p>

                            <div className="mt-6 space-y-3">

                                {plan.features.map(
                                    (feature) => (

                                        <div
                                            key={feature}
                                            className="flex items-center gap-2"
                                        >

                                            <Check
                                                size={18}
                                                className="text-green-600"
                                            />

                                            <span className="text-sm text-gray-600">
                                                {feature}
                                            </span>

                                        </div>

                                    )
                                )}

                            </div>

                            <button
                                type="button"
                                disabled={
                                    loading ||
                                    plan.key === "FREE"
                                }
                                onClick={() => {

                                    if (
                                        plan.key === "PREMIUM"
                                    ) {
                                        handlePremiumUpgrade();
                                    }

                                }}
                                className={`w-full mt-8 py-3 rounded-lg font-medium transition ${
                                    plan.key === "FREE"
                                        ? "bg-gray-100 text-gray-500 cursor-not-allowed"
                                        : plan.key === "PREMIUM"
                                        ? "bg-blue-600 text-white hover:bg-blue-700"
                                        : "bg-gray-900 text-white hover:bg-gray-800"
                                }`}
                            >

                                {loading &&
                                plan.key === "PREMIUM"
                                    ? "Processing..."
                                    : plan.key === "FREE"
                                    ? "Current Plan"
                                    : plan.key === "PREMIUM"
                                    ? "Upgrade to Premium"
                                    : "Contact Sales"}

                            </button>

                        </div>

                    ))}

                </div>

                <div className="mt-8 text-center">

                    <Link
                        to="/owner/restaurants"
                        className="text-blue-600 hover:underline"
                    >
                        ← Back to Restaurants
                    </Link>

                </div>

            </div>

        </div>
    );
}

export default Pricing;