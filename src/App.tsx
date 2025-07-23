import axios from "axios";
import { useRoutes } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "./App.css";
import routes from "./routes";
import WindowScroll from "./WindowScroll";
// import Navbar from "./components/Navbar/Navbar";

axios.defaults.baseURL = import.meta.env.VITE_APP_API_BASE_URL + "/api";
axios.defaults.headers.common["Authorization"] =
  "Bearer " + import.meta.env.VITE_APP_TOKEN;

const App = () => {
  const appRoutes = useRoutes(routes());

  return (
    <div>
      <ToastContainer />
      <WindowScroll />
      {appRoutes}
    </div>
  );
};

export default App;
