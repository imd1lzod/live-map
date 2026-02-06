import { MapContainer, Marker, Popup, TileLayer } from "react-leaflet";
import WsClients from "../../components/websocket";
import { useMemo, useState } from "react";
import { useClientsLocation } from "../../hooks/useClientsLocation";
// import { useGetLocationHistory } from "../../hooks/useLocationHistory";

export type Agent = {
    id: number;
    full_name: string;
    username: string;
    email: string;
    phone_number: string;

    user_type: "AGENT" | string;
    user_type_display: string;

    is_active: boolean;
    is_online: boolean;
    is_working_status: boolean;
    status: boolean;

    date_joined: string;
    last_login: string;
    last_activity: string | null;
    manager_full_name: string;

    last_location: {
        latitude: number | null;
        longitude: number | null;
        timestamp: string | null;
        is_working_status: boolean;
    };

    location_history: any[];
};

export type Client = {
    latitude: number;
    longitude: number;
    photo_url: string
    id: number
    client_full_name: string
}

const Main = () => {
    const center: [number, number] = [40.517273, 70.951654];
    const positions = {}

    const [agents, setAgents] = useState<Agent[]>([]);
    const [selectedAgentId, setSelectedAgentId] = useState<string>("");
    const [wsStatus, setWsStatus] = useState<string>("Disconnected");

    const options = useMemo(() => {
        return agents.map((a) => ({
            id: String(a.id),
            label: a.username || a.full_name || `Agent ${a.id}`,
            isOnline: a.is_online,
        }));
    }, [agents]);

    // const {data} = useGetLocationHistory(selectedAgentId)

    const { data: clientsData } = useClientsLocation();
    const realClientsData = clientsData?.results;
    console.log(realClientsData);
    

    return (
        <div
            style={{
                width: "100%",
                maxWidth: 1200,
                margin: "0 auto",
                position: "relative",
                top: "100px",
            }}
        >
            <p>WS Status: {wsStatus}</p>

            <select
                value={selectedAgentId}
                onChange={(e) => setSelectedAgentId(e.target.value)}
                style={{
                    width: "100%",
                    padding: "15px",
                    background: "white",
                    borderRadius: "15px",
                    marginBottom: "20px",
                }}
            >
                <option value="">Tanlang...</option>

                {options.map((o) => (
                    <option key={o.id} value={o.id}>
                        {o.label} {o.isOnline ? "🟢" : "🔴"}
                    </option>
                ))}
            </select>

            <MapContainer
                center={center}
                zoom={10}
                style={{ height: 500, width: "100%", borderRadius: 12 }}
            >
                <TileLayer
                    attribution="&copy; OpenStreetMap contributors"
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />

                {realClientsData?.map(
                    (client: Client) => {
                        return (
                            <Marker
                                position={[client?.latitude, client?.longitude]}
                            >
                                <Popup>
                                    <img src={client?.photo_url} alt="" />
                                    <p>ID: {client?.id}</p>
                                    <p>Name: {client?.client_full_name}</p>
                                </Popup>
                            </Marker>
                        );
                    },
                )}
            </MapContainer>

            <WsClients onAgents={setAgents} onStatus={setWsStatus} />
        </div>
    );
};

export default Main;
