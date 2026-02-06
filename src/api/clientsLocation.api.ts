import api from "./base.api";

export async function clientsLocation() {
        const res =  await api.get(`/location/clients/locations-list`)
        return res.data
}