import { useEffect } from "react";

export type Agent = {
  id: number
  full_name: string
  username: string
  email: string
  phone_number: string

  user_type: "AGENT" | string
  user_type_display: string

  is_active: boolean
  is_online: boolean
  is_working_status: boolean
  status: boolean

  date_joined: string
  last_login: string
  last_activity: string | null
  manager_full_name: string

  last_location: {
    latitude: number | null
    longitude: number | null
    timestamp: string | null
    is_working_status: boolean
  }

  location_history: any[] // agar keyin struktura bo‘lsa, alohida type qilamiz
}


type Props = {
  onAgents: (agents: Agent[]) => void;
  onStatus?: (status: string) => void;
};

export default function WsClients({ onAgents, onStatus }: Props) {
  const token = localStorage.getItem("accessToken");
  const cleanToken = token?.replace("Bearer", "").trim();

  useEffect(() => {
    if (!cleanToken) {
      onStatus?.("No token");
      return;
    }

    const ws = new WebSocket(
      `wss://gps.mxsoft.uz/ws/location/?token=${cleanToken}`
    );

    ws.onopen = () => onStatus?.("Connected");
    ws.onclose = () => onStatus?.("Disconnected");
    ws.onerror = () => onStatus?.("Error");

    ws.onmessage = (event) => {
      try {
        const parsedData = JSON.parse(event.data);

        if (Array.isArray(parsedData.agents_data)) {
          onAgents(parsedData.agents_data);
        }
      } catch (error) {
        console.log(error);
      }
    };

    return () => ws.close();
  }, [cleanToken, onAgents, onStatus]);

  return null; // UI shart emas, data uzatadi xolos
}
