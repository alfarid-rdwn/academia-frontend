import api from "./api";

export const getCurrentUser = async () => {

    const response = await api.get("/user");

    return response.data;

};