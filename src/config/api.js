import axios from "axios";

export const api = axios.create({
  baseURL: "http://localhost:3000/api",
});

// ✅ Para los endpoints que requieran token JWT
export const setAuthToken = (token) => {
  if (token) {
    api.defaults.headers.common["Authorization"] = `Bearer ${token}`;
  } else {
    delete api.defaults.headers.common["Authorization"];
  }
};