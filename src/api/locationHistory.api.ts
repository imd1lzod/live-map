import api from "./base.api";

export async function locationHistory(id: string) {
        const res = await api.get(`/location/agents/${id}/location-history`)
        return res.data
}