import { useQuery } from "@tanstack/react-query";
import { clientsLocation } from "../api/clientsLocation.api";

export function useClientsLocation() {
        return useQuery({
                queryKey: ['clients-location'],
                queryFn: clientsLocation
        })
}