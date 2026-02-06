import api from "./base.api";

interface Register {
    email: string;
    password: string;
    device_id: string;
    firebase_token: string;
}
export async function login(data: Register) {
    const res = await api.post("/account/login/", data);
    return res.data;
}