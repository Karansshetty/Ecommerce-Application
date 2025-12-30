import axios from "axios";
// ... existing imports ...

export const API = axios.create({
  baseURL: process.env.REACT_APP_API_URL || "http://localhost:8080/api/",
});

API.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("krist-app-token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  }
);

// Add response interceptor for error handling
API.interceptors.response.use(
  (response) => {
    if (response.data && response.data.token) {
      localStorage.setItem('krist-app-token', response.data.token);
    }
    return response;
  },
  (error) => {
    if (error.response?.status === 401) {
      // Handle unauthorized access: clear token and dispatch event
      localStorage.removeItem("krist-app-token");
      window.dispatchEvent(new Event("unauthorized"));

      // **IMPORTANT:** Resolve the promise with a default value (like null or {})
      // instead of rejecting it for 401 errors.
      return Promise.resolve(null); // Return null or {} based on expected data structure
    } else if (error.response?.status === 429) {
      // Handle rate limit errors - keep rejection so component can show snackbar
      // console.warn removed as per previous instruction
      return Promise.reject(error);
    } else {
      // Handle other errors - keep rejection so component can show snackbar
      // console.error removed as per previous instruction
      return Promise.reject(error);
    }
  }
);

// ... rest of your API functions ...
export const UserSignUp = async (data) => await API.post("/user/signup", data);
export const UserSignIn = async (data) => await API.post("/user/signin", data);

//Products
export const getAllProducts = async (filter) => {
  try {
    const response = await API.get(`/products?${filter}`);
    return response.data;
  } catch (error) {
    throw error;
  }
};


export const getProductDetails = async (id) => await API.get(`/products/${id}`);

//Cart
export const getCart = async () => await API.get("/user/cart");

export const addToCart = async (data) =>
  await API.post(`/user/cart/`, data);

export const deleteFromCart = async (data) =>
  await API.patch(`/user/cart`, data); // Remove the trailing slash here
export const getFavourite = async () =>
  await API.get('/user/favorite');

export const addToFavourite = async (data) =>
  await API.post(`/user/favorite/`, data);

export const deleteFromFavourite = async (data) =>
  await API.patch(`/user/favorite/`, data);

//Orders
export const placeOrder = async (data) =>
  await API.post(`/user/order/`, data);

export const getOrders = async () =>
  await API.get(`/user/order/`);


