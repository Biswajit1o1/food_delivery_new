import API from "./api";

export const placeOrder = async (order) => {
    const response = await API.post("/orders", order);
    return response.data;
};

export const getOrders = async () => {
    const response = await API.get("/orders");
    return response.data;
};