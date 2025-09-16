import {
    CHAT_LOADER_URL,
    REMINDER_LOADER_URL,
    NOTIFICATION_EVENT_LISTNER,
    CHAT_APP_HEIGHT, WHATSAPP_APP_HEIGHT,
} from '../../../common/constants'
import { CommTypes, CUSTOM_PAYLOAD_EVENT } from "../../../constants"
import { UserState } from '../UserInterface'
import { DashboardData } from '../UserInterface'

export function loadChatPlugin(
    { commTypes, trccPluginLoaded }: Pick<UserState, 'commTypes' | 'trccPluginLoaded'>,
    scriptLoadCommType: string,
    payload: any,
) {
    if (trccPluginLoaded.includes(CommTypes.chat)) {
        window.openTrccApp({ project: scriptLoadCommType, additionalDetail: { initChatTopic: true } })
    } else {
        window.loadAppCommon({
            url: CHAT_LOADER_URL,
            commType: commTypes,
            scriptLoadCommType,
            eventName: NOTIFICATION_EVENT_LISTNER,
            payload,
        })
    }
}

export function loadReminderPlugin(scriptLoadCommType: string, payload: any, source: string) {
    window.loadReminderApp({
        commType: scriptLoadCommType,
        payload,
        url: REMINDER_LOADER_URL,
        eventName: NOTIFICATION_EVENT_LISTNER,
        callbackPayload: { source },
    })
}

export function handleMSNTNotification(
    dashboardData: DashboardData | undefined,
    sessionKey: string,
    msnt: any,
    readNotification: Function,
) {
    if (dashboardData && dashboardData.user?.id && msnt?.[0]?.id) {
        readNotification({
            userId: dashboardData.user.id,
            sessionKey,
            id: msnt[0].id,
        })
        return true
    }
    return false
}

export function fallbackMSNTNotification(msnt: any) {
    const interval = setInterval(() => {
        document.dispatchEvent(
            new CustomEvent(CUSTOM_PAYLOAD_EVENT, {
                detail: JSON.stringify({
                    reminder_id: msnt[0].id,
                }),
            }),
        )
        clearInterval(interval)
    }, 1000)
}

// TODO - is it relevant?
export function setChatPosition(commType: string) {
    const element = document.getElementById(commType)
    const menu = document.getElementById("trcc-plugin-sidenav")
    if (menu && element && window.chatApp) {
        const { width: menuWidth } = menu.getBoundingClientRect()
        const { top: chatPositionTop } = element.getBoundingClientRect()
        const right = menuWidth + 2
        const appHeight = (commType === "chat" ? CHAT_APP_HEIGHT: WHATSAPP_APP_HEIGHT) + 5
        const windowHeight = window.innerHeight
        const top = Math.max(
            0,
            Math.min(chatPositionTop, windowHeight - appHeight),
        )
        window.chatApp.setHistoryModalPositionByCords(right, top)
    }
}
