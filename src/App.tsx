import axios from "axios";
import { useRoutes } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "./App.css";
import routes from "./routes";
// import Navbar from "./components/Navbar/Navbar";

axios.defaults.baseURL = import.meta.env.VITE_APP_API_BASE_URL;
axios.defaults.headers.common[
  "Authorization"
] = `576fafb30ba43eee12978625c762d588524f9b6dd6fc12ff88a3fc56a5198727a30763a5ba7c4ab6e96b1d0b55e5d89d4a3dd71aea689694b47967c6201720654035ddbc070268f507528a1ff6dbeb4b5701641775884201c55614b216c47b03e951df7c6fcadd4c9102cd240a0c5f80adcc16560dccba9b5e70e1619b26dffd`;
const App = () => {
  const appRoutes = useRoutes(routes());

  return (
    <div>
      <ToastContainer />
      {appRoutes}
    </div>
  );
};

export default App;
