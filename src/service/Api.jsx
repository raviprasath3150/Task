import axios from "axios";

const baseUrl = import.meta.env.VITE_API_URL;

export const postData = (data) => {
  return axios.post(`${baseUrl}`, data, {
    headers: {
      "Content-Type": "application/json",
    },
  });
};
