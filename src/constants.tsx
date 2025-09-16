
import { CommTypesAndOther, SEPERATOR } from "./components/User/Thread/SideBar/typedefs"

export const PLUGIN_PARAMS_STORE_KEY = "pluginParams"
export const ADDITIONAL_TRCC_PARAM_STORE_KEY = "additionalTrccParam"
export const REMINDER_PLUGIN_PARAM_STORE_KEY = "reminderPluginParam"

export const enum CommTypes {
    softphone = "softphone",
    calls = "calls",
    message = "message",
    mailapp = "mail",
    chat = "chat",
    whatsapp = "whatsapp",
    facebook = "facebook",
    notes = "notes",
    reminder = "reminder",
    notification = "notification",
}

export const NEW_CHAT = 'new_chat';
export const NEW_MAIL = 'new_mail';

export const STANDALONE = 'standalone';
export const TRCC_STANDALONE = 'trccStandalone';

export const EVENT_TRCC_PLUGIN_SESSION_STORAGE = 'trccPluginEventUpdateSessionStorage';
export const EVENT_TRCC_PLUGIN_LOADED = 'trccPluginLoadedEvent';
export const EVENT_CHAT_STATS = 'MessengerService.Chat.Stats';
export const EVENT_WHATS_STATS = 'MessengerService.Whatsapp.Stats';
export const EVENT_FBS_STATS = 'MessengerService.Facebook.Stats';
export const EVENT_NOTIFICATION_UNREAD_STATS = 'msntUnreadNotificationCount';
export const CLOSE_TRCC_APP = 'closeTrccApp';
export const CUSTOM_PAYLOAD_EVENT = 'customPayLoadEvent';

export const chatCommType = [
    CommTypes.chat,
    CommTypes.whatsapp,
    CommTypes.facebook,
]

export const defaultCommTypeArray: CommTypesAndOther[] = [
    CommTypes.calls,
    CommTypes.message,
    CommTypes.mailapp,
    SEPERATOR,
    CommTypes.chat,
    CommTypes.whatsapp,
    CommTypes.facebook,
    SEPERATOR,
    CommTypes.notes,
    CommTypes.reminder,
    CommTypes.notification,
    NEW_MAIL
    //"new_chat"
]

export const emcProject = {
    CMS_CHAT: 'CMS_CHAT',
    LMS_CHAT: 'LMS_CHAT',
    GMAIL_APP: 'GMAIL_APP',
    CMS_GMAIL: 'CMS_GMAIL',
    GMAIL: 'GMAIL',
    CMS_WHATSAPP: 'CMS_WHATSAPP',
    FBS: 'FBS',
    RMND: 'RMND',
    MSNT: 'MSNT',
}

export const emcProjectMapping: Record<string, CommTypes | string> = {
    'CMS_CHAT': CommTypes.chat,
    'LMS_CHAT': CommTypes.chat,
    'GMAIL_APP': 'gmail',
    'CMS_GMAIL': 'gmail',
    'GMAIL': 'gmail',
    'CMS_WHATSAPP': CommTypes.whatsapp,
    'FBS': CommTypes.facebook,
    'RMND': CommTypes.reminder,
    'MSNT': CommTypes.notification,
}

export const AUTH_DATA = 'authData'

export const roles = {
    trccShowMainPage: 'trccShowMainPage',
    trccShowNewMailApp: 'trccShowNewMailApp',
    newChatEnabled: 'NEW_CHAT_ENABLED',
}