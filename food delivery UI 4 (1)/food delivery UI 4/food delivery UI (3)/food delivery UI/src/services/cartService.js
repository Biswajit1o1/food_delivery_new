import axios from "axios";

const API = process.env.REACT_APP_API_URL || "http://localhost:5000/api/cart";

export const getCartItems = (userId) =>
    axios.get(`${API}/user/${userId}`);

export const addToCart = (cartItem) =>
    axios.post(API, cartItem);

export const updateCartItem = (id, quantity) =>
    axios.put(`${API}/${id}?quantity=${quantity}`);

export const deleteCartItem = (id) =>
    axios.delete(`${API}/${id}`);