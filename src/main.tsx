import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router";
import { App } from "./App.tsx";
import { DataProvider } from "./data.tsx";
import { DisplayProvider } from "./display.tsx";
import "./styles.css";
import "./scenes.css";
import "./interface.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <DisplayProvider>
        <DataProvider>
          <App />
        </DataProvider>
      </DisplayProvider>
    </BrowserRouter>
  </StrictMode>,
);
