import {
    Store,
    CheckCircle,
    Clock,
    CreditCard,
    Plus,
    ArrowRight
} from "lucide-react";

import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

import {
    getOwnerRestaurants,
    getOwnerSubscription
} from "../../services/restaurantService";


function OwnerDashboard() {

    const navigate = useNavigate();

    const [restaurants, setRestaurants] = useState([]);
    const [subscription, setSubscription] = useState(null);

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");


    useEffect(() => {
        loadDashboard();
    }, []);


    const loadDashboard = async () => {

        try {

            setLoading(true);
            setError("");

            const [
                restaurantsData,
                subscriptionData
            ] = await Promise.all([
                getOwnerRestaurants(),
                getOwnerSubscription()
            ]);

            setRestaurants(restaurantsData);
            setSubscription(subscriptionData);

        } catch (error) {

            console.error(
                "Failed to load dashboard:",
                error
            );

            setError(
                error.response?.data?.message ||
                "Unable to load dashboard data."
            );

        } finally {

            setLoading(false);

        }
    };


    const totalRestaurants = restaurants.length;

    const approvedRestaurants =
        restaurants.filter(
            restaurant => restaurant.approved === true
        ).length;

    const pendingRestaurants =
        restaurants.filter(
            restaurant => restaurant.approved === false
        ).length;


    const restaurantLimitReached =
        subscription &&
        subscription.restaurantLimit !== -1 &&
        subscription.restaurantCount >=
            subscription.restaurantLimit;


    const handleAddRestaurant = () => {

        if (restaurantLimitReached) {

            navigate("/owner/pricing");

            return;
        }

        navigate("/owner/restaurants/add");
    };


    if (loading) {

        return (
            <div className="p-8">

                <h1 className="text-2xl font-bold text-gray-900">
                    Dashboard
                </h1>

                <p className="mt-4 text-gray-500">
                    Loading dashboard...
                </p>

            </div>
        );
    }


    return (

        <div className="p-4 sm:p-6 lg:p-8">

            {/* Header */}

            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">

                <div>

                    <h1 className="text-2xl font-bold text-gray-900">
                        Owner Dashboard
                    </h1>

                    <p className="text-gray-500 mt-1">
                        Manage your restaurants and business.
                    </p>

                </div>


                {/* Add Restaurant / Upgrade Button */}

                <button
                    type="button"
                    onClick={handleAddRestaurant}
                    className="inline-flex items-center justify-center gap-2 px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
                >

                    <Plus size={18} />
                    Add Restaurant

                </button>

            </div>


            {/* Error */}

            {error && (

                <div className="mb-6 p-4 bg-red-50 border border-red-200 text-red-700 rounded-lg">
                    {error}
                </div>

            )}


            {/* Statistics */}

            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 mb-8">

                <StatCard
                    title="Total Restaurants"
                    value={totalRestaurants}
                    icon={<Store size={22} />}
                />

                <StatCard
                    title="Approved"
                    value={approvedRestaurants}
                    icon={<CheckCircle size={22} />}
                />

                <StatCard
                    title="Pending Approval"
                    value={pendingRestaurants}
                    icon={<Clock size={22} />}
                />

                <StatCard
                    title="Current Plan"
                    value={subscription?.planName || "-"}
                    icon={<CreditCard size={22} />}
                />

            </div>


            {/* Subscription Usage */}

            {subscription && (

                <div className="bg-white border border-gray-200 rounded-xl p-5 mb-8">

                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">

                        <div>

                            <div className="flex items-center gap-2">

                                <CreditCard
                                    size={20}
                                    className="text-blue-600"
                                />

                                <h2 className="font-semibold text-gray-900">
                                    {subscription.planName} Plan
                                </h2>

                            </div>


                            <p className="text-sm text-gray-500 mt-1">

                                {subscription.restaurantLimit === -1
                                    ? `${subscription.restaurantCount} restaurants`
                                    : `${subscription.restaurantCount} of ${subscription.restaurantLimit} restaurants used`
                                }

                            </p>

                        </div>


                        {subscription.restaurantLimit !== -1 && (

                            <Link
                                to="/owner/pricing"
                                className="inline-flex items-center justify-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                            >
                                Upgrade Plan
                                <ArrowRight size={16} />
                            </Link>

                        )}

                    </div>


                    {/* Progress bar */}

                    {subscription.restaurantLimit !== -1 && (

                        <div className="mt-4">

                            <div className="flex justify-between text-xs text-gray-500 mb-2">

                                <span>
                                    Restaurant Usage
                                </span>

                                <span>
                                    {subscription.restaurantCount}/
                                    {subscription.restaurantLimit}
                                </span>

                            </div>


                            <div className="w-full bg-gray-100 rounded-full h-2">

                                <div
                                    className="bg-blue-600 h-2 rounded-full"
                                    style={{
                                        width: `${Math.min(
                                            100,
                                            (
                                                subscription.restaurantCount /
                                                subscription.restaurantLimit
                                            ) * 100
                                        )}%`
                                    }}
                                />

                            </div>

                        </div>

                    )}

                </div>

            )}


            {/* Restaurants */}

            <div className="bg-white border border-gray-200 rounded-xl">

                <div className="flex items-center justify-between p-5 border-b border-gray-200">

                    <div>

                        <h2 className="font-semibold text-gray-900">
                            Your Restaurants
                        </h2>

                        <p className="text-sm text-gray-500 mt-1">
                            Recently added restaurants
                        </p>

                    </div>


                    <Link
                        to="/owner/restaurants"
                        className="flex items-center gap-1 text-sm text-blue-600 hover:text-blue-700"
                    >
                        View all
                        <ArrowRight size={16} />
                    </Link>

                </div>


                {restaurants.length === 0 ? (

                    <div className="p-10 text-center">

                        <Store
                            size={40}
                            className="mx-auto text-gray-400"
                        />

                        <h3 className="mt-4 font-semibold">
                            No restaurants yet
                        </h3>

                        <p className="text-gray-500 mt-1">
                            Create your first restaurant.
                        </p>

                    </div>

                ) : (

                    <div className="divide-y divide-gray-100">

                        {restaurants
                            .slice(0, 5)
                            .map(restaurant => (

                                <div
                                    key={restaurant.id}
                                    className="p-5 flex items-center justify-between"
                                >

                                    <div>

                                        <h3 className="font-medium text-gray-900">
                                            {restaurant.restaurantName}
                                        </h3>

                                        <p className="text-sm text-gray-500 mt-1">
                                            {restaurant.city},{" "}
                                            {restaurant.state}
                                        </p>

                                    </div>


                                    <span
                                        className={`
                                            px-3 py-1 rounded-full text-xs font-medium
                                            ${
                                                restaurant.approved
                                                    ? "bg-green-100 text-green-700"
                                                    : "bg-yellow-100 text-yellow-700"
                                            }
                                        `}
                                    >
                                        {restaurant.approved
                                            ? "Approved"
                                            : "Pending"}
                                    </span>

                                </div>

                            ))}

                    </div>

                )}

            </div>

        </div>
    );
}


function StatCard({
    title,
    value,
    icon
}) {

    return (

        <div className="bg-white border border-gray-200 rounded-xl p-5">

            <div className="flex items-center justify-between">

                <div>

                    <p className="text-sm text-gray-500">
                        {title}
                    </p>

                    <p className="text-2xl font-bold text-gray-900 mt-2">
                        {value}
                    </p>

                </div>


                <div className="w-11 h-11 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center">
                    {icon}
                </div>

            </div>

        </div>
    );
}


export default OwnerDashboard;