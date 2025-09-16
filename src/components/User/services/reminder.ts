import { CUSTOM_PAYLOAD_EVENT } from "../../../constants"

export function initNotificationApp({
    commType,
    source,
    onFail,
}: {
    commType: string
    source: string
    onFail: () => void
}) {
    const pluginParamRaw = sessionStorage.getItem("reminderPluginParam")

    if (!pluginParamRaw) {
        onFail()
        return
    }

    try {
        const pluginParam = JSON.parse(pluginParamRaw)

        // установить source в параметрах
        pluginParam.source = source
        pluginParam.commType = commType

        const event = new CustomEvent(CUSTOM_PAYLOAD_EVENT, {
            detail: JSON.stringify(pluginParam),
        })

        document.dispatchEvent(event)
    } catch (err) {
        console.warn("Reminder plugin param parse failed:", err)
        onFail()
    }
}