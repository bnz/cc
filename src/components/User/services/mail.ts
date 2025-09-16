import { CommTypes } from "../../../constants"
import { toggleModalBackdrop, getCloseButtonFromMailApp } from "../helpers/uiHelpers"

export function initMailApp({ mailAppClass, onClose, source }: {
    mailAppClass: string
    onClose: () => void
    source: string
}) {
    const container = document.getElementsByClassName(mailAppClass)?.[0]
    if (!container) {
        return
    }

    const closeButton = getCloseButtonFromMailApp(container)
    if (closeButton) {
        closeButton.addEventListener("click", onClose)
    }

    toggleModalBackdrop(true)
}

export function closeMailApp({
    mailAppClass,
    containerClass = "mail-modal",
    setShowMailContainer,
}: {
    mailAppClass: string
    containerClass?: string
    setShowMailContainer: (val: boolean) => void
}) {
    const container = document.getElementsByClassName(mailAppClass)?.[0]
    if (!container) {
        return
    }

    toggleModalBackdrop(false)
    setShowMailContainer(false)

    const root = document.getElementsByClassName(containerClass)?.[0]
    if (root) {
        root.innerHTML = ""
    }
}

export function isMailApp(commType: CommTypes): boolean {
    return [CommTypes.mailapp, "new_mail"].includes(commType)
}
