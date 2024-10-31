import React, { createContext, useContext, useEffect, useState } from "react";
import { GlobalContext } from "./Context";
import {
  socketCommands,
  socketListeners,
} from "../interfaces/socket.interface";

interface ConversationContextType {
  conversations: any[];
  setConversations: React.Dispatch<React.SetStateAction<any[]>>;
}

const ConversationContext = createContext<ConversationContextType | undefined>(
  undefined
);

const ConversationProvider = ({ children }: { children: React.ReactNode }) => {
  const { socket } = useContext(GlobalContext);
  const [conversations, setConversations] = useState<any[]>([]);

  useEffect(() => {
    const storedConversations = localStorage.getItem("conversations");

    if (storedConversations) {
      setConversations(JSON.parse(storedConversations));
    } else {
      createNewChat();
    }
  }, [socket]);

  const createNewChat = async () => {
    const name = "New Huzaifa Chat";

    if (socket) {
      const newChatPayload = {
        command: socketCommands.NEW_CHAT,
        name,
      };

      socket.emit(socketListeners.MESSAGE, JSON.stringify(newChatPayload));
    }
  };

  useEffect(() => {
    if (socket) {
      socket.on(socketListeners.MESSAGE, (data: any) => {
        const { command, conversations: newConversations, success } = data;

        if (
          success &&
          command === socketCommands.NEW_CHAT &&
          newConversations
        ) {
          const updatedConversations = [...conversations, newConversations];
          setConversations(updatedConversations);
          localStorage.setItem(
            "conversations",
            JSON.stringify(updatedConversations)
          );
        }
      });
    }
  }, [socket, conversations]);

  return (
    <ConversationContext.Provider value={{ conversations, setConversations }}>
      {children}
    </ConversationContext.Provider>
  );
};

export default ConversationProvider;
