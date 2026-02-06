import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import { BrowserRouter } from "react-router";
import { QueryClientProvider } from "@tanstack/react-query";
import { queryClient } from "./hooks/queryClient.ts";
import "leaflet/dist/leaflet.css";


createRoot(document.getElementById("root")!).render(
    <StrictMode>
      <QueryClientProvider client={queryClient}>
                <BrowserRouter>
            <App />
        </BrowserRouter>
      </QueryClientProvider>

    </StrictMode>,
);
