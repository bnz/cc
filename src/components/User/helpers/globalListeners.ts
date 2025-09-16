import { User } from "../User"
import {
    NOTIFICATION_EVENT_LISTNER,
} from "../../../common/constants"
import {
    EVENT_TRCC_PLUGIN_SESSION_STORAGE,
    EVENT_CHAT_STATS,
    EVENT_WHATS_STATS,
    EVENT_FBS_STATS,
    CLOSE_TRCC_APP,
    EVENT_TRCC_PLUGIN_LOADED,
    EVENT_NOTIFICATION_UNREAD_STATS,
} from "../../../constants"

export function addGlobalListeners(instance: User) {
    window.addEventListener(EVENT_TRCC_PLUGIN_SESSION_STORAGE, instance.updateSideBar)
    window.addEventListener(EVENT_CHAT_STATS, instance.handleMessengerChat)
    window.addEventListener(EVENT_WHATS_STATS, instance.handleMessengerWhatsapp)
    window.addEventListener(EVENT_FBS_STATS, instance.handleMessengerFacebook)
    document.addEventListener(CLOSE_TRCC_APP, instance.closeTrccAppCallback)
    window.addEventListener(EVENT_TRCC_PLUGIN_LOADED, instance.trccPluginLoadedCallback)
    document.addEventListener(EVENT_NOTIFICATION_UNREAD_STATS, instance.handleNotificationCount)
    window.addEventListener(NOTIFICATION_EVENT_LISTNER, instance.handleNotificationEvent)
}

export function removeGlobalListeners(instance: User) {
    window.removeEventListener(EVENT_TRCC_PLUGIN_SESSION_STORAGE, instance.updateSideBar)
    window.removeEventListener(EVENT_CHAT_STATS, instance.handleMessengerChat)
    window.removeEventListener(EVENT_WHATS_STATS, instance.handleMessengerWhatsapp)
    window.removeEventListener(EVENT_FBS_STATS, instance.handleMessengerFacebook)
    document.removeEventListener(CLOSE_TRCC_APP, instance.closeTrccAppCallback)
    window.removeEventListener(EVENT_TRCC_PLUGIN_LOADED, instance.trccPluginLoadedCallback)
    document.removeEventListener(EVENT_NOTIFICATION_UNREAD_STATS, instance.handleNotificationCount)
    window.removeEventListener(NOTIFICATION_EVENT_LISTNER, instance.handleNotificationEvent)
}
