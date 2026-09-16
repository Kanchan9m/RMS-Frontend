import { useState } from "react";
import { ArrowLeft } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";

import {
    createRestaurant
} from "../../services/restaurantService";


function AddRestaurant() {

    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        restaurantName: "",
        address: "",
        phone: "",
        email: "",
        state: "",
        city: "",
        pincode: ""
    });

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");


    const handleChange = e => {

        const {
            name,
            value
        } = e.target;

        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };


    const handleSubmit = async e => {

        e.preventDefault();

        try {

            setLoading(true);
            setError("");

            await createRestaurant(formData);

            navigate("/owner/restaurants");

        } catch (error) {

            console.error("Restaurant creation failed:",error);
            const message = error.response?.data?.message ||"Unable to create restaurant.";
 
    if (message.includes("Restaurant limit reached")) {
        navigate("/owner/pricing");
        return;
    }

    setError(message);

        } finally {

            setLoading(false);
        }
    };


    return (

        <div className="p-4 sm:p-6 lg:p-8 max-w-4xl">

            <Link
                to="/owner/restaurants"
                className="inline-flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-6"
            >
                <ArrowLeft size={18} />
                Back to Restaurants
            </Link>


            <div className="mb-6">

                <h1 className="text-2xl font-bold text-gray-900">
                    Add Restaurant
                </h1>

                <p className="text-gray-500 mt-1">
                    Add your restaurant information.
                </p>

            </div>


            {error && (

                <div className="mb-6 p-4 bg-red-50 border border-red-200 text-red-700 rounded-lg">
                    {error}
                </div>

            )}


            <form
                onSubmit={handleSubmit}
                className="bg-white border border-gray-200 rounded-xl p-6"
            >

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">


                    <Input
                        label="Restaurant Name"
                        name="restaurantName"
                        value={formData.restaurantName}
                        onChange={handleChange}
                        required
                    />


                    <Input
                        label="Restaurant Email"
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                    />


                    <Input
                        label="Phone Number"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        required
                    />


                    <Input
                        label="City"
                        name="city"
                        value={formData.city}
                        onChange={handleChange}
                    />


                    <Input
                        label="State"
                        name="state"
                        value={formData.state}
                        onChange={handleChange}
                    />


                    <Input
                        label="Pincode"
                        name="pincode"
                        value={formData.pincode}
                        onChange={handleChange}
                    />


                    <div className="md:col-span-2">

                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Address
                        </label>

                        <textarea
                            name="address"
                            value={formData.address}
                            onChange={handleChange}
                            required
                            rows="4"
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
                        />

                    </div>

                </div>


                <div className="mt-6 pt-6 border-t border-gray-200 flex justify-end gap-3">

                    <Link
                        to="/owner/restaurants"
                        className="px-5 py-3 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
                    >
                        Cancel
                    </Link>


                    <button
                        type="submit"
                        disabled={loading}
                        className="px-5 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50"
                    >
                        {loading
                            ? "Creating..."
                            : "Create Restaurant"}
                    </button>

                </div>

            </form>

        </div>
    );
}


function Input({
    label,
    name,
    type = "text",
    value,
    onChange,
    required
}) {

    return (

        <div>

            <label className="block text-sm font-medium text-gray-700 mb-2">
                {label}
            </label>

            <input
                type={type}
                name={name}
                value={value}
                onChange={onChange}
                required={required}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
            />

        </div>
    );
}


export default AddRestaurant;