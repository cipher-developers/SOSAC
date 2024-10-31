import { useContext, useEffect, useRef, useState } from "react";
import { GlobalContext } from "../Context/Context";
import {
  socketCommands,
  socketListeners,
} from "../interfaces/socket.interface";

function useForceUpdate() {
  const [value, setValue] = useState(0);
  return () => setValue((value) => value + 1);
  console.log(value);
}

const Home = () => {
  const forceUpdate = useForceUpdate();
  const { socket } = useContext(GlobalContext);
  const widgetRef = useRef<any>(null);

  const [conversations, setConversations] = useState<any[]>([]);

  useEffect(() => {
    if (socket?.current) {
      console.log("Socket message section connected:", socket.current.id);

      socket.current.emit(
        socketListeners.MESSAGE,
        JSON.stringify({
          command: socketCommands.GET_ALL_CONVERSATIONS,
        })
      );

      console.log("Emitted command:", socketCommands.GET_ALL_CONVERSATIONS);

      socket.current.on(socketListeners.MESSAGE, socketListenerHandler);
    }

    return () => {
      if (socket?.current) {
        socket.current.off(socketListeners.MESSAGE, socketListenerHandler);
      }
    };
  }, [socket]);

  const socketListenerHandler = (data: any) => {
    console.log("Conversations received: ", data);
    widgetRef.current = data;

    try {
      const parsedData = typeof data === "string" ? JSON.parse(data) : data;
      if (Array.isArray(parsedData)) {
        setConversations(parsedData);
      }
    } catch (error) {
      console.error("Error parsing received data:", error);
    }

    forceUpdate();
  };

  return (
    <div>
      <h2>Conversations</h2>
      {conversations.length > 0 ? (
        <ul>
          {conversations.map((conversation) => (
            <li key={conversation.id}>{conversation.name}</li>
          ))}
        </ul>
      ) : (
        <p>No conversations available</p>
      )}
    </div>
  );
};

export default Home;
