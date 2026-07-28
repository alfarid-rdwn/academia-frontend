import api from "./api";

export const forgotPassword = async (email) => {

    const response = await api.post("/forgot-password", {
        email,
    });

    return response.data;

};