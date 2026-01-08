import axios from "axios";

const BASE_URL = "http://10.0.2.2:8000/api/"; 

export const endpoints = {
  login: "/o/token/",
  currentUser: "/users/current-user/",
  registerCustomer: "/users/register/",
  registerProvider: "/users/register-provider/",

  categories: "/services/categories/",
  services: "/services/",
  serviceDetails: (id) => `/services/${id}/`,

  bookings: "/bookings/",
  myBookings: "/bookings/my/",

  reviews: (serviceId) => `/services/${serviceId}/reviews/`,

  providerReport: "/reports/provider/",
  adminReport: "/reports/admin/",
};

export const authApis = (token) =>
  axios.create({
    baseURL: BASE_URL,
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

export default axios.create({
  baseURL: BASE_URL,
});
