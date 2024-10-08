import { Link, useRoutes } from "react-router-dom";
import routes from "./routes";
import "./App.css";

const App = () => {
  const appRoutes = useRoutes(routes());

  return (
    <div>

      <div className="flex gap-5">
        <Link to="/home">
          <button className="border py-2 px-5 rounded-lg bg-blue-600 text-white">Home</button>
        </Link>
        <Link to="/about">
          <button className="border py-2 px-5 rounded-lg bg-blue-600 text-white">About</button>
        </Link>
      </div>

      {appRoutes}
    </div>
  );
};

export default App;
