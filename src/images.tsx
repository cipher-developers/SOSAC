import React from "react";
import Analytics from "./assets/sidebar-menu-icons/analytics.svg?react";
import Conversation from "./assets/sidebar-menu-icons/conversation.svg?react";
import Dashboard from "./assets/sidebar-menu-icons/dashboard.svg?react";
import DataSource from "./assets/sidebar-menu-icons/data_source.svg?react";
import LiveChat from "./assets/sidebar-menu-icons/live_chat.svg?react";
import ProactiveSales from "./assets/sidebar-menu-icons/active_sales.svg?react";
import Profileimage from "./assets/sidebar-menu-icons/profile_image.svg?react";
import Store from "./assets/sidebar-menu-icons/store.svg?react";
import Widget from "./assets/sidebar-menu-icons/widget.svg?react";
import Logo from "./assets/logo.svg?react";
import WidgetArrow from "./assets/widget-icons/arrow.svg?react";
import ProfileImage from "./assets/sidebar-menu-icons/profile_image.svg?react";
import Arrow from "./assets/widget-icons/arrow.svg?react";
import InfoIcon from "./assets/widget-icons/info_icon.svg?react";
import Avatar from "./assets/widget-icons/add_avatar.svg?react";
import GirlImage from "./assets/widget-icons/girl_image.svg?react";
import AddColorTheme from "./assets/widget-icons/color_theme.svg?react";
import UseAvatar from "./assets/widget-icons/use_avatar.svg?react";
import AddAvatar from "./assets/widget-icons/add_avatar.svg?react";
import Message from "./assets/widget-icons/messages.svg?react";
import QuestionMark from "./assets/widget-icons/question_mark.svg?react";
import UseDynamicAvatar from "./assets/widget-icons/dynamic_avatar.svg?react";
import DeleteIcon from "./assets/widget-icons/delete.svg?react";
import Minus from "./assets/widget-icons/minus.svg?react";
import Plus from "./assets/widget-icons/plus.svg?react";
import Dots from "./assets/widget-icons/dots.svg?react";
import Email from "./assets/widget-icons/email.svg?react";
import Phone from "./assets/widget-icons/phone.svg?react";
import WhatsApp from "./assets/widget-icons/WhatsApp.svg?react";
import Messenger from "./assets/widget-icons/messenger.svg?react";
import Instagram from "./assets/widget-icons/instagram.svg?react";
import Flag from "./assets/widget-icons/flag.svg?react";
import Copy from "./assets/widget-icons/copy_icon.svg?react";
import AskAiImage from "./assets/widget-icons/ask_image.svg?react";
import MiniShop from "./assets/widget-icons/shop_image.svg?react";
import Chatbot from "./assets/chatbot-icons/chatbot_icon.svg?react";
import DownArrow from "./assets/chatbot-icons/arrow_down.svg?react";
import Insert from "./assets/chatbot-icons/insert.svg?react";
import Ranavo from "./assets/chatbot-icons/ranavo.svg?react";
import Emoji from "./assets/chatbot-icons/emoji.svg?react";
import AI from "./assets/conversation-icons/ai.svg?react";
import Customer from "./assets/conversation-icons/customer.svg?react";
import Details from "./assets/conversation-icons/details.svg?react";
import Dress from "./assets/conversation-icons/dress.svg?react";
import Flags from "./assets/conversation-icons/flag.svg?react";
import ProfileLogo from "./assets/conversation-icons/profileLogo.svg?react";
import Shopify from "./assets/conversation-icons/shopify.svg?react";
import Solved from "./assets/conversation-icons/solved.svg?react";
import Survey from "./assets/conversation-icons/survey.svg?react";
import RightArrow from "./assets/conversation-icons/rightarrow.svg?react";

import ProfilePic from "./assets/Live-preview-icons/ProfileLogo.svg?react";
import Person from "./assets/Live-preview-icons/person.svg?react";
import ShopifyLogo from "./assets/Live-preview-icons/shopifylogo.svg?react";
import Customers from "./assets/Live-preview-icons/customer.svg?react";
import Solve from "./assets/Live-preview-icons/solve.svg?react";
import Detail from "./assets/Live-preview-icons/details.svg?react";
import ArrowBelow from "./assets/Live-preview-icons/arrowdown.svg?react";
import Right from "./assets/Live-preview-icons/right.svg?react";
import Dresses from "./assets/Live-preview-icons/dress.svg?react";
import Trash from "./assets/Live-preview-icons/trash.svg?react";
import Edit from "./assets/Live-preview-icons/edit.svg?react";
import Cross from "./assets/Live-preview-icons/cross.svg?react";
import MessageIcon from "./assets/Live-preview-icons/message.svg?react";
import Google from "./assets/Auth/google.svg?react";
import LeftArrow from "./assets/Auth/arrow-left-2.svg?react";
import RIghtArrow from "./assets/Auth/arrow-right-3.svg?react";

// images
import AuthImage from "./assets/Auth/Pict Group.png";
import AuthImage1 from "./assets/Auth/Pict Group_1.png";
import AuthImage2 from "./assets/Auth/illustration1.png";
import AuthImage3 from "./assets/Auth/illustration2.png";
import AuthImage4 from "./assets/Auth/illustration.png";
import PlusIcon from "./assets/Auth/plus.svg?react";
import Tick from "./assets/Auth/tick.svg?react";
import AuthFile from "./assets/Auth/file.svg?react";

// auth svg
import InfoCircle from "./assets/Auth/info-circle.svg?react";

// sidebar menu icons
import TextLogo from "./assets/sidebar-menu-icons/textlogo.svg?react";
import DarkLogo from "./assets/sidebar-menu-icons/logo-dark 1.svg?react";
import AloDashboard from "./assets/sidebar-menu-icons/alodashboard.svg?react";
import Menu from "./assets/sidebar-menu-icons/menu.svg?react";
import Wallet from "./assets/sidebar-menu-icons/empty-wallet.svg?react";
import Setting from "./assets/sidebar-menu-icons/setting-2.svg?react";
import User from "./assets/sidebar-menu-icons/user.svg?react";

// navbar
import Notification from "./assets/navbar/notification.svg?react";
import Mode from "./assets/navbar/sun.svg?react";
import Search from "./assets/navbar/Addon.svg?react";
import Moon from "./assets/navbar/moon.svg?react";
import ProfileDownArrow from "./assets/navbar/shape.svg?react";
export const images = {
  AuthImage,
  AuthImage1,
  AuthImage2,
  AuthImage3,
  AuthImage4,
  // svgs
  ProfileDownArrow: (props: React.SVGProps<SVGSVGElement>) => (
    <ProfileDownArrow {...props} />
  ),
  Search: (props: React.SVGProps<SVGSVGElement>) => <Search {...props} />,
  Moon: (props: React.SVGProps<SVGSVGElement>) => <Moon {...props} />,
  Notification: (props: React.SVGProps<SVGSVGElement>) => (
    <Notification {...props} />
  ),
  Mode: (props: React.SVGProps<SVGSVGElement>) => <Mode {...props} />,
  DarkLogo: (props: React.SVGProps<SVGSVGElement>) => <DarkLogo {...props} />,
  TextLogo: (props: React.SVGProps<SVGSVGElement>) => <TextLogo {...props} />,
  AloDashboard: (props: React.SVGProps<SVGSVGElement>) => (
    <AloDashboard {...props} />
  ),
  Menu: (props: React.SVGProps<SVGSVGElement>) => <Menu {...props} />,
  Wallet: (props: React.SVGProps<SVGSVGElement>) => <Wallet {...props} />,
  Setting: (props: React.SVGProps<SVGSVGElement>) => <Setting {...props} />,
  User: (props: React.SVGProps<SVGSVGElement>) => <User {...props} />,
  AuthFile: (props: React.SVGProps<SVGSVGElement>) => <AuthFile {...props} />,
  Tick: (props: React.SVGProps<SVGSVGElement>) => <Tick {...props} />,
  PlusIcon: (props: React.SVGProps<SVGSVGElement>) => <PlusIcon {...props} />,
  InfoCircle: (props: React.SVGProps<SVGSVGElement>) => (
    <InfoCircle {...props} />
  ),
  Google: (props: React.SVGProps<SVGSVGElement>) => <Google {...props} />,
  LeftArrow: (props: React.SVGProps<SVGSVGElement>) => <LeftArrow {...props} />,
  RIghtArrow: (props: React.SVGProps<SVGSVGElement>) => (
    <RIghtArrow {...props} />
  ),
  Logo: (props: React.SVGProps<SVGSVGElement>) => <Logo {...props} />,
  Analytics: (props: React.SVGProps<SVGSVGElement>) => <Analytics {...props} />,
  Conversation: (props: React.SVGProps<SVGSVGElement>) => (
    <Conversation {...props} />
  ),
  Dashboard: (props: React.SVGProps<SVGSVGElement>) => <Dashboard {...props} />,
  DataSource: (props: React.SVGProps<SVGSVGElement>) => (
    <DataSource {...props} />
  ),
  LiveChat: (props: React.SVGProps<SVGSVGElement>) => <LiveChat {...props} />,
  ProactiveSales: (props: React.SVGProps<SVGSVGElement>) => (
    <ProactiveSales {...props} />
  ),
  Profileimage: (props: React.SVGProps<SVGSVGElement>) => (
    <Profileimage {...props} />
  ),
  Store: (props: React.SVGProps<SVGSVGElement>) => <Store {...props} />,
  Widget: (props: React.SVGProps<SVGSVGElement>) => <Widget {...props} />,
  WidgetArrow: (props: React.SVGProps<SVGSVGElement>) => (
    <WidgetArrow {...props} />
  ),
  ProfileImage: (props: React.SVGProps<SVGSVGElement>) => (
    <ProfileImage {...props} />
  ),
  Arrow: (props: React.SVGProps<SVGSVGElement>) => <Arrow {...props} />,
  InfoIcon: (props: React.SVGProps<SVGSVGElement>) => <InfoIcon {...props} />,
  Avatar: (props: React.SVGProps<SVGSVGElement>) => <Avatar {...props} />,
  GirlImage: (props: React.SVGProps<SVGSVGElement>) => <GirlImage {...props} />,
  AddColorTheme: (props: React.SVGProps<SVGSVGElement>) => (
    <AddColorTheme {...props} />
  ),
  UseAvatar: (props: React.SVGProps<SVGSVGElement>) => <UseAvatar {...props} />,
  AddAvatar: (props: React.SVGProps<SVGSVGElement>) => <AddAvatar {...props} />,
  Message: (props: React.SVGProps<SVGSVGElement>) => <Message {...props} />,
  QuestionMark: (props: React.SVGProps<SVGSVGElement>) => (
    <QuestionMark {...props} />
  ),
  UseDynamicAvatar: (props: React.SVGProps<SVGSVGElement>) => (
    <UseDynamicAvatar {...props} />
  ),
  DeleteIcon: (props: React.SVGProps<SVGSVGElement>) => (
    <DeleteIcon {...props} />
  ),
  Minus: (props: React.SVGProps<SVGSVGElement>) => <Minus {...props} />,
  Plus: (props: React.SVGProps<SVGSVGElement>) => <Plus {...props} />,
  Dots: (props: React.SVGProps<SVGSVGElement>) => <Dots {...props} />,
  Email: (props: React.SVGProps<SVGSVGElement>) => <Email {...props} />,
  Phone: (props: React.SVGProps<SVGSVGElement>) => <Phone {...props} />,
  WhatsApp: (props: React.SVGProps<SVGSVGElement>) => <WhatsApp {...props} />,
  Messenger: (props: React.SVGProps<SVGSVGElement>) => <Messenger {...props} />,
  Instagram: (props: React.SVGProps<SVGSVGElement>) => <Instagram {...props} />,
  Flag: (props: React.SVGProps<SVGSVGElement>) => <Flag {...props} />,
  Copy: (props: React.SVGProps<SVGSVGElement>) => <Copy {...props} />,
  AskAiImage: (props: React.SVGProps<SVGSVGElement>) => (
    <AskAiImage {...props} />
  ),
  MiniShop: (props: React.SVGProps<SVGSVGElement>) => <MiniShop {...props} />,
  Chatbot: (props: React.SVGProps<SVGSVGElement>) => <Chatbot {...props} />,
  DownArrow: (props: React.SVGProps<SVGSVGElement>) => <DownArrow {...props} />,
  Insert: (props: React.SVGProps<SVGSVGElement>) => <Insert {...props} />,
  Ranavo: (props: React.SVGProps<SVGSVGElement>) => <Ranavo {...props} />,
  Emoji: (props: React.SVGProps<SVGSVGElement>) => <Emoji {...props} />,

  AI: (props: React.SVGProps<SVGSVGElement>) => <AI {...props} />,
  Customer: (props: React.SVGProps<SVGSVGElement>) => <Customer {...props} />,
  Details: (props: React.SVGProps<SVGSVGElement>) => <Details {...props} />,
  Dress: (props: React.SVGProps<SVGSVGElement>) => <Dress {...props} />,
  Flags: (props: React.SVGProps<SVGSVGElement>) => <Flags {...props} />,
  ProfileLogo: (props: React.SVGProps<SVGSVGElement>) => (
    <ProfileLogo {...props} />
  ),
  Shopify: (props: React.SVGProps<SVGSVGElement>) => <Shopify {...props} />,
  Solved: (props: React.SVGProps<SVGSVGElement>) => <Solved {...props} />,
  Survey: (props: React.SVGProps<SVGSVGElement>) => <Survey {...props} />,
  RightArrow: (props: React.SVGProps<SVGSVGElement>) => (
    <RightArrow {...props} />
  ),

  ProfilePic: (props: React.SVGProps<SVGSVGElement>) => (
    <ProfilePic {...props} />
  ),
  Person: (props: React.SVGProps<SVGSVGElement>) => <Person {...props} />,
  ShopifyLogo: (props: React.SVGProps<SVGSVGElement>) => (
    <ShopifyLogo {...props} />
  ),
  Customers: (props: React.SVGProps<SVGSVGElement>) => <Customers {...props} />,
  Solve: (props: React.SVGProps<SVGSVGElement>) => <Solve {...props} />,
  Detail: (props: React.SVGProps<SVGSVGElement>) => <Detail {...props} />,
  ArrowBelow: (props: React.SVGProps<SVGSVGElement>) => (
    <ArrowBelow {...props} />
  ),
  Right: (props: React.SVGProps<SVGSVGElement>) => <Right {...props} />,
  Dresses: (props: React.SVGProps<SVGSVGElement>) => <Dresses {...props} />,
  Trash: (props: React.SVGProps<SVGSVGElement>) => <Trash {...props} />,
  Edit: (props: React.SVGProps<SVGSVGElement>) => <Edit {...props} />,
  Cross: (props: React.SVGProps<SVGSVGElement>) => <Cross {...props} />,
  MessageIcon: (props: React.SVGProps<SVGSVGElement>) => (
    <MessageIcon {...props} />
  ),
};
