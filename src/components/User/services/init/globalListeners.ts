import type { Dispatch } from "react"
import { UserState } from "../../UserInterface"
import { CommTypes, EVENT_TRCC_PLUGIN_LOADED } from "../../../../constants"

export function addGlobalListeners(params: {
    dispatch: Dispatch<any>
    state: UserState
}) {
    const { dispatch, state } = params

    const handleMessageEvent = (event: MessageEvent) => {
        if (event.data === "closeTrccApp") {
            document.dispatchEvent(new CustomEvent("closeTrccApp", {
                detail: { project: "mainPage" },
            }))
        }
    }

    const handleTrccPluginLoaded = (e: Event) => {
        const event = e as CustomEvent<{ commType: CommTypes }>
        if (!event.detail.commType) return

        dispatch({
            type: "SET_STATE",
            payload: {
                trccPluginLoaded: [...state.trccPluginLoaded, event.detail.commType],
            },
        })

        if (event.detail.commType === CommTypes.chat && !state.chatInit) {
            // chat init
        }

        if (event.detail.commType === CommTypes.softphone && !state.initSoftphone) {
            // softphone init
        }
    }

    const unreadEventHandler = (event: Event, target: string) => {
        const detail = (event as CustomEvent<{ unread: number }>).detail
        dispatch({
            type: "SET_STATE",
            payload: { [target]: detail?.unread || 0 },
        })
    }

    const handleNotificationCount = (event: CustomEvent<number>) => {
        dispatch({
            type: "SET_STATE",
            payload: { unreadNotificationCount: event.detail || 0 },
        })
    }

    window.addEventListener("message", handleMessageEvent)
    document.addEventListener("msnt_custom_history_count", (e) => unreadEventHandler(e, "unreadChatCount"))
    document.addEventListener("msngr_chat_event", (e) => unreadEventHandler(e, "unreadChatCount"))
    document.addEventListener("msngr_whatsapp_event", (e) => unreadEventHandler(e, "unreadWhatsappCount"))
    document.addEventListener("msngr_facebook_event", (e) => unreadEventHandler(e, "unreadFacebookCount"))
    document.addEventListener("msntUnreadNotificationCount", handleNotificationCount)
    document.addEventListener("closeTrccApp", () => {

    })
    document.addEventListener(EVENT_TRCC_PLUGIN_LOADED, handleTrccPluginLoaded)
}

export function removeGlobalListeners() {
    window.removeEventListener("message", () => {})
    document.removeEventListener("msnt_custom_history_count", () => {})
    document.removeEventListener("msngr_chat_event", () => {})
    document.removeEventListener("msngr_whatsapp_event", () => {})
    document.removeEventListener("msngr_facebook_event", () => {})
    document.removeEventListener("msntUnreadNotificationCount", () => {})
    document.removeEventListener("closeTrccApp", () => {})
    document.removeEventListener(EVENT_TRCC_PLUGIN_LOADED, () => {})
}
