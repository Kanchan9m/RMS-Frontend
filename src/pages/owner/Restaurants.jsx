import {
    Plus,
    Search,
    MapPin,
    Store
} from "lucide-react";

import { Link } from "react-router-dom";
import { useEffect, useState } from "react";

import {
    getOwnerRestaurants
} from "../../services/restaurantService";


function Restaurants() {

    const [restaurants, setRestaurants] = useState([]);
    const [search, setSearch] = useState("");

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");


    useEffect(() => {
        loadRestaurants();
    }, []);


    const loadRestaurants = async () => {

        try {

            setLoading(true);
            setError("");

            const data = await getOwnerRestaurants();

            setRestaurants(data);

        } catch (error) {

            console.error(error);

            setError(
                error.response?.data?.message ||
                "Unable to load restaurants."
            );

        } finally {

            setLoading(false);

        }
    };


    const filteredRestaurants =
        restaurants.filter(restaurant => {

            const name =
                restaurant.restaurantName
                    ?.toLowerCase() || "";

            const city =
                restaurant.city
                    ?.toLowerCase() || "";

            const searchValue =
                search.toLowerCase();

            return (
                name.includes(searchValue) ||
                city.includes(searchValue)
            );
        });


    return (

        <div className="p-4 sm:p-6 lg:p-8">

            {/* Header */}

            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">

                <div>

                    <h1 className="text-2xl font-bold text-gray-900">
                        All Restaurants
                    </h1>

                    <p className="text-gray-500 mt-1">
                        Manage all your restaurants.
                    </p>

                </div>


                <Link
                    to="/owner/restaurants/add"
                    className="inline-flex items-center justify-center gap-2 px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                >
                    <Plus size={18} />
                    Add Restaurant
                </Link>

            </div>


            {/* Search */}

            <div className="bg-white border border-gray-200 rounded-xl p-4 mb-6">

                <div className="relative max-w-md">

                    <Search
                        size={18}
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                    />

                    <input
                        type="text"
                        placeholder="Search restaurant or city..."
                        value={search}
                        onChange={e =>
                            setSearch(e.target.value)
                        }
                        className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
                    />

                </div>

            </div>


            {/* Loading */}

            {loading && (

                <div className="bg-white border rounded-xl p-10 text-center">

                    <p className="text-gray-500">
                        Loading restaurants...
                    </p>

                </div>

            )}


            {/* Error */}

            {!loading && error && (

                <div className="bg-red-50 border border-red-200 text-red-700 rounded-xl p-5">
                    {error}
                </div>

            )}


            {/* Empty */}

            {!loading &&
                !error &&
                filteredRestaurants.length === 0 && (

                    <div className="bg-white border rounded-xl p-12 text-center">

                        <Store
                            size={45}
                            className="mx-auto text-gray-400"
                        />

                        <h2 className="mt-4 font-semibold text-gray-900">
                            No restaurants found
                        </h2>

                        <p className="text-gray-500 mt-1">
                            Add a restaurant to get started.
                        </p>

                    </div>
                )}


            {/* Restaurant Cards */}

            {!loading &&
                !error &&
                filteredRestaurants.length > 0 && (

                    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">

                        {filteredRestaurants.map(
                            restaurant => (

                                <div
                                    key={restaurant.id}
                                    className="bg-white border border-gray-200 rounded-xl overflow-hidden hover:shadow-md transition"
                                >

                                    <div className="h-36 bg-gray-100 flex items-center justify-center">

                                        <Store
                                            size={48}
                                            className="text-gray-400"
                                        />

                                    </div>


                                    <div className="p-5">

                                        <div className="flex items-start justify-between gap-3">

                                            <h2 className="font-semibold text-gray-900">
                                                {restaurant.restaurantName}
                                            </h2>


                                            <span
                                                className={`
                                                    shrink-0 px-2.5 py-1 rounded-full text-xs font-medium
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


                                        <div className="flex items-center gap-1 text-sm text-gray-500 mt-3">

                                            <MapPin size={15} />

                                            {restaurant.city},{" "}
                                            {restaurant.state}

                                        </div>


                                        <p className="text-sm text-gray-500 mt-2">
                                            {restaurant.phone}
                                        </p>

                                    </div>

                                </div>

                            )
                        )}

                    </div>
                )}

        </div>
    );
}


export default Restaurants;