// import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import { BrowserRouter } from "react-router-dom";
import "./index.css";
import Context from "./Context/Context.tsx";
// import ConversationProvider from "./Context/ConversationContext.tsx";

createRoot(document.getElementById("root")!).render(
  // <StrictMode>
  <Context>
    {/* <ConversationProvider> */}
      <BrowserRouter>
        <App />
      </BrowserRouter>
    {/* </ConversationProvider> */}
  </Context>
  // </StrictMode>
);
