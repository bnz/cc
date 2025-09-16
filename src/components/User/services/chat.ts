import { CommTypes } from "../../../constants"
import { NewChatConfig } from "../UserInterface"

export function initChatApp(params: {
    agentId: number
    sessionId: string
    projectType: string
    container: HTMLElement
    isStandalone: boolean
}) {
    const { agentId, sessionId, projectType, container, isStandalone } = params

    const config = {
        availableNamespaces: ["chat", "facebook", "whatsapp"],
        emcProject: projectType,
        sessionId,
        agentId,
        settings: {
            hideMainIcon: true,
            hideTabs: true,
            ...(isStandalone && { manualWindowClosing: true }),
        },
    }

    if (window.messengerService) {
        window.messengerService.createChatEl(container)
        window.messengerService.loader(config)
    }
}

export function initNewChatApp(config: NewChatConfig) {
    if (typeof window.initChat === "function") {
        window.initChat(config)
    } else {
        console.error("initChat function is not available.")
    }
}

export function openChatApp(commType: CommTypes, options: {
    isBusiness: boolean
    additionalParams?: any
    menuElement?: HTMLElement | null
    isStandalone: boolean
    setPosition?: boolean
}) {
    if (!window.messengerService || !window.messengerService.api) {
        return
    }

    const { isBusiness, additionalParams, menuElement, isStandalone, setPosition = true } = options

    if (setPosition && menuElement && window.chatApp) {
        const menuWidth = menuElement.getBoundingClientRect().width
        const top = menuElement.getBoundingClientRect().top
        const right = menuWidth + 2
        const appHeight = 540 + 5 // default chat height
        const maxTop = window.innerHeight - appHeight

        window.chatApp.setHistoryModalPositionByCords(right, Math.max(0, Math.min(top, maxTop)))
    }

    window.messengerService.api.toggleMainWindow(commType)

    if (isBusiness && sessionStorage.getItem("additional_trcc_param")) {
        const payload = JSON.parse(sessionStorage.getItem("additional_trcc_param") || "{}")
        window.messengerService.api.addBusinessObject(payload)
    }

    if (isStandalone && !additionalParams?.initChatTopic) {
        document.dispatchEvent(new CustomEvent("MessengerService.CloseAllTopics"))
    }
}

export function triggerChatOpenByEvent(commType: CommTypes, payload: any) {
    if (window.messengerService?.api) {
        window.openTrccApp?.({ project: commType, additionalDetail: { initChatTopic: true } })
        window.messengerService.api.topicInitialOpenByEvents(payload)
    }
}
