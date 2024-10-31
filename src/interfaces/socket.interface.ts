export enum socketCommands {
  GET_ALL_CONVERSATIONS = "get_all_chats",
  GET_CONVERSATIONS = "get_chats",
  GET_LIVE_CHATS = 'get_livechats',
  FETCH_MESSAGES = "fetch_messages",
  NEW_MESSAGE = "new_message",
  SEND_MESSAGE_TO_CUSTOMER = "send_message_to_customer",
  SEND_MESSAGE = "send_message",
  RECEIVE_MESSAGE = 'receive_message',
  NEW_CHAT = "new_chat",
  SET_VISIBILITY = "set_visibility",
  UPDATE_CHAT_NAME = "update_chat_name",
  DELETE_MESSAGE = "delete_message",
  ADMIN_TAKE_OVER_CHAT = "admin_takover",
}

export enum socketListeners {
  JOIN = "join",
  WIDGET = "widget",
  MESSAGE = "message",
}
