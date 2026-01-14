import axios from "axios";

export const searchProperties = async (filters) => {
  const params = new URLSearchParams(filters).toString();
  const response = await axios.get(`/api/properties/search?${params}`);
  return response.data;
};
