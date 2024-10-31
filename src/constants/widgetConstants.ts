import { CollectLeads } from "../../generated/models/CollectLeads";
import { EntryIcon } from "../../generated/models/EntryIcon";
import { EntryPoint } from "../../generated/models/EntryPoint";
import { TriggerConditionsDto } from "../../generated/models/TriggerConditionsDto";
import {
  AgentHandOver,
  Behaviour,
  ChatbotPersonification,
  ChatWindow,
  // CollectLeads,
  ContactMethod,
  Greeting,
} from "../interfaces/widgetInterface";

export const ChatWindowValues: ChatWindow = {
  chatbotAvatar: "",
  chatbotName: "",
  themeColor: "",
};

export const EntryPointValues: EntryPoint = {
  entryIcon: {
    selectedOption: EntryIcon.selectedOption.USE_AVATAR,
    path: "", // Initialize with an empty string or a default path
  },
  position: EntryPoint.position.LEFT,
  buttonSize: EntryPoint.buttonSize._48,
  marginLeft: 32,
  marginBottom: 32,
  animation: EntryPoint.animation.STATIC_ANIMATION,
};

export const GreetingValues: Greeting = {
  popGreeting: [],
  chatWindowGreeting: "",
};

export const initialCollectLeads: CollectLeads = {
  description: "",
  triggerConditions: {
    isActive: false,
    selectedOption: TriggerConditionsDto.selectedOption.FIXED_DIALOGUES, // Match this as well
    fixedDuration: 0,
    fixedDialogues: 0,
  },
  informationToBeCollected: {
    email: false,
    telephone: false,
  },
};

const defaultContactMethod: ContactMethod = {
  active: false,
  value: null,
};

const initialAgentHandOver: AgentHandOver = {
  email: defaultContactMethod,
  call: defaultContactMethod,
  whatsapp: defaultContactMethod,
  messenger: defaultContactMethod,
  instagram: defaultContactMethod,
};

const initialGreeting: Greeting = {
  popGreeting: [],
  chatWindowGreeting: "Hello! How can I assist you today?",
};

export const initialChatBotPersonificationValue: Behaviour = {
  greeting: initialGreeting,
  collectLeads: initialCollectLeads,
  quickQuestions: [
    "What can I help you with today?",
    "Do you need any recommendations?",
  ],
  chatbotPersonification: ChatbotPersonification.PROFESSIONAL,
  agentHandOver: initialAgentHandOver,
};

export const initialContactValues: AgentHandOver = {
  email: { active: false, value: null },
  call: { active: false, value: null },
  whatsapp: { active: false, value: null },
  messenger: { active: false, value: null },
  instagram: { active: false, value: null },
};
