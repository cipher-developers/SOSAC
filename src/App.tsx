import { useRoutes } from "react-router-dom";
import routes from "./routes";
import "./App.css";
import axios from "axios";
import { useContext } from "react";
import { GlobalContext } from "./Context/Context";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

axios.defaults.baseURL = "http://localhost:8100/";

const App = () => {
  const { user } = useContext(GlobalContext);
  const appRoutes = useRoutes(routes(user));

  return (
    <div>
      <ToastContainer />
      {appRoutes}
    </div>
  );
};

export default App;
