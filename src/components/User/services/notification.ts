import { putElement } from "../helpers"

const NOTIFICATION_URL = "/messenger-notification-AAQW33VD5DXWER/fe/notifications/appLoader.js"

export function initNotification(param: {
    agentId: any
    sessionId: any
    projectType: string
    isStandalone: boolean
}) {
    const notificationScript = document.createElement("script")
    notificationScript.src = NOTIFICATION_URL
    document.head.appendChild(notificationScript)

    notificationScript.onload = () => {
        const config = {
            mantisId: 755,
            sessionId: param.sessionId,
            agentId: param.agentId,
            project: param.projectType,
            settings: param.isStandalone ? { manualWindowClosing: true } : {},
        }
        const element = getNotificationRootElement(param.isStandalone)
        window.messengerServiceNotification.createRootElement(element)
        console.log("TRCC Notification init", config)
        window.messengerServiceNotification.loader(config)
    }
}

function getNotificationRootElement(isStandalone: boolean) {
    if (!isStandalone) {
        return document.body
    }

    const element = document.createElement("div")
    element.classList.add(
        "TRCCStandalone",
        "trccApplicationMain",
        "trccBorder",
        "hide",
        "app-standalone-position",
        "position-5"
    )
    element.setAttribute("data-commtype", "notification")

    const returnedElement = putElement(element)
    if (!returnedElement) {
        const notificationInterval = setInterval(() => {
            putElement(element, notificationInterval)
        }, 100)
    }

    return element
}
