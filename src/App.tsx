import { useRoutes } from "react-router-dom";
import routes from "./routes";
import "./App.css";
import axios from "axios";
import { useContext } from "react";
import { GlobalContext } from "./Context/Context";




axios.defaults.baseURL = "http://192.168.1.9:8100/";

const App = () => {

  const {user} = useContext(GlobalContext)
  const appRoutes = useRoutes(routes(user));

  return (
    <div>
      {appRoutes}
    </div>
  );
};

export default App;
