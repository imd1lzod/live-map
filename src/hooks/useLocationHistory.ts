import { useQuery } from "@tanstack/react-query";
import { locationHistory } from "../api/locationHistory.api";

export function useGetLocationHistory(agent_id: string) {
        return useQuery({
                queryKey: ['lHistory', agent_id],
                queryFn: () => locationHistory(agent_id),
                enabled: !!agent_id
        })
}