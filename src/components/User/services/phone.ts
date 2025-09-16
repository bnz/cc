import { createStandaloneContainer, ensureContainerIsMounted, retryAppendContainer } from "../helpers"

export function initSoftphoneApp(params: {
    isStandalone: boolean
    sessionKey: string
    softphoneInitData: Record<string, any>
}) {
    if (
        typeof window === "undefined" ||
        typeof window.VoipWebRTC === "undefined" ||
        !params.sessionKey
    ) return

    if (params.isStandalone) {
        const element = createStandaloneContainer("softphone", 1)
        const success = ensureContainerIsMounted(element)
        if (!success) {
            retryAppendContainer(element, "trccApplicationOuter", { current: null })
        }
    }

    const initParam = {
        ...(params.isStandalone && {
            container: document.getElementById("softphoneContainer"),
            styles: { width: "100%", height: "100%", boxShadow: "none" },
            manualCloseOnly: true,
        }),
        button: document.getElementById("softphonedisabled"),
        authorization: { sessionKey: params.sessionKey },
        ...params.softphoneInitData,
    }

    console.log("Softphone init", initParam)
    void window.VoipWebRTC.init(initParam)
}

export function initPhone(isBusiness: boolean, toggleModal: (open: boolean) => void, commType: string) {
    if (!isBusiness) {
        toggleModal(true)
    } else {
        window.dispatchEvent(new CustomEvent("opencallhistory", {
            detail: { tab: commType === "message" ? "sms": commType },
        }))
    }
}
