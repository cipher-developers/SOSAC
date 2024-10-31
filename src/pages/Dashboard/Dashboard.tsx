import { useContext } from "react";
import { GlobalContext } from "../../Context/Context";

const Dashboard = () => {
  const { user } = useContext(GlobalContext);
  return (
    <div className="">
      <p>this is dashboard</p>

      {user ? (
        <div>
          <h1>Welcome, {user.name}!</h1>
          <p>Email: {user.email}</p>
          <p>Address: {user.address}</p>
        </div>
      ) : (
        <p>No user logged in.</p>
      )}
    </div>
  );
};

export default Dashboard;
