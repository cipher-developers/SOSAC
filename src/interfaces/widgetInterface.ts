import { CollectLeads } from "../../generated/models/CollectLeads";

// Enums
export enum EntryIcon {
  USE_AVATAR = "use-avatar",
  USE_ICON = "use-icon",
  USER_DYNAMIC_AVATAR = "user-dynamic-avatar",
}

export enum Position {
  LEFT = "left",
  RIGHT = "right",
}

export enum ButtonSize {
  SIZE_48 = 48,
  SIZE_60 = 60,
  SIZE_72 = 72,
}

export enum Animation {
  STATIC_ANIMATION = "static-animation",
  BREATHING_LIGHT = "breathing-light",
  ZOOM = "zoom",
  FLASH = "flash",
}

export enum SelectedOption {
  FIXED_DURATION = "fixed-duration",
  FIXED_DIALOGUES = "fixed-dialogues",
}

export enum ChatbotPersonification {
  PROFESSIONAL = "professional",
  HUMOROUS = "humorous",
  FRIENDLY = "friendly",
  ENTHUSIASTIC = "enthusiastic",
}

// Interfaces

//? Parent Interface==============================================
export interface IWidget {
  data: IWidget | null;
  userId: string;
  appearance: Appearance;
  behaviour: Behaviour;
  settings: Settings;
}
//? Parent Interface==============================================

interface EntryPoint {
  entryIcon: EntryIcon;
  position: Position;
  buttonSize: ButtonSize;
  marginLeft: number;
  marginBottom: number;
  animation: Animation;
}

export interface ChatWindow {
  chatbotAvatar: string | null;
  chatbotName: string;
  themeColor: string;
  file?: Blob;
}

export interface Appearance {
  chatWindow: ChatWindow;
  entryPoint: EntryPoint;
}

export interface Greeting {
  popGreeting: string[];
  chatWindowGreeting: string;
}


export interface ContactMethod {
  active: boolean;
  value: string | null;
}

export interface AgentHandOver {
  email: ContactMethod;
  call: ContactMethod;
  whatsapp: ContactMethod;
  messenger: ContactMethod;
  instagram: ContactMethod;
}

export interface Behaviour {
  greeting: Greeting;
  collectLeads: CollectLeads;
  quickQuestions: string[];
  chatbotPersonification: ChatbotPersonification;
  agentHandOver: AgentHandOver;
}

export interface ContentItem {
  id: number;
  text: string;
}

export interface PersonalityItem {
  id: ChatbotPersonification;
  label: string;
  description: string;
}

export interface Language {
  language: Language | null;
  chatWindowWidget: {
    selectedOption: string;
    selectedLanguage: string;
  };
  aiResponse: {
    selectedOption: string;
    selectedLanguage: string;
  };
}

export interface Settings {
  language: Language;
  credits: boolean;
}

export interface CreditStatus {
  credits: boolean;
}

export interface Color {
  name: string;
  className?: string;
  customColor?: string;
}
