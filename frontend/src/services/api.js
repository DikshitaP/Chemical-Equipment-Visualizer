import axios from "axios";

const BASE_URL = "http://127.0.0.1:8000";

export const getHistory = () => {
  return axios.get(`${BASE_URL}/history/`);
};

export const uploadFile = (file) => {
  const formData = new FormData();
  formData.append("file", file);

  return axios.post(`${BASE_URL}/upload/`, formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
};
