import api from "./api";


export const getOwnerRestaurants = async () => {

    const response = await api.get(
        "/rms/owner/restaurant"
    );

    return response.data;
};


export const createRestaurant = async (restaurantData) => {

    const response = await api.post(
        "/rms/owner/restaurant",
        restaurantData
    );

    return response.data;
};


export const getRestaurantById = async (restaurantId) => {

    const response = await api.get(
        `/rms/owner/restaurant/${restaurantId}`
    );

    return response.data;
};

export const updateRestaurant = async (
    restaurantId,
    restaurantData
) => {
    const response = await api.put(
        `/rms/owner/restaurant/${restaurantId}`,
        restaurantData
    );

    return response.data;
};



export const getOwnerSubscription = async () => {
    const response = await api.get("/rms/owner/subscription");
    return response.data;
};

export const createPremiumSubscription = async () => {
    const response = await api.post(
        "/rms/owner/subscription/create"
    );

    return response.data;
};

export const verifyRazorpayPayment = async (paymentData) => {
    const response = await api.post(
        "/rms/owner/subscription/verify",
        paymentData
    );

    return response.data;
};