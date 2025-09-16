import { CommTypes, STANDALONE, TRCC_STANDALONE, REMINDER_PLUGIN_PARAM_STORE_KEY } from "../constants"
import type { ParsedJson, PluginParams } from "../typedefs"

export function reinitNotes(parsedJson: ParsedJson) {
    console.log("::: reinitNotes")

    window.reinitNotesPlugin?.({
        businessId: parsedJson.objectRelation?.[0]?.id ?? 0,
        businessName: parsedJson.objectRelation?.[0]?.name ?? "",
        project: parsedJson.project ?? "",
    })
}

export function reinitReminder(parsedJson: PluginParams) {
    console.log("::: reinitReminder")

    sessionStorage.setItem(
        REMINDER_PLUGIN_PARAM_STORE_KEY,
        JSON.stringify({
            project: parsedJson.project,
            sessionKey: parsedJson.sessionKey,
            company: parsedJson.company ?? '',
            objectRelation: parsedJson.objectRelation?.[0] ?? null,
            additionalParam: parsedJson.additionalParam?.reminder ?? {},
            source: parsedJson.source === STANDALONE ? TRCC_STANDALONE : '',
        }),
    )
}

export function reloadSubApplication(params: ParsedJson) {
    console.log("::: reloadSubApplication")

    if (window.reinitNotesPlugin) {
        reinitNotes(params)
    } else {
        const interval = setInterval(function () {
            if (window.reinitNotesPlugin) {
                clearInterval(interval)
                reinitNotes(params)
            }
        }, 1000)
    }

    if (params.commTypes.includes(CommTypes.reminder)) {
        if (sessionStorage.getItem(REMINDER_PLUGIN_PARAM_STORE_KEY)) {
            reinitReminder(params)
        } else {
            const interval = setInterval(function () {
                if (sessionStorage.getItem(REMINDER_PLUGIN_PARAM_STORE_KEY)) {
                    clearInterval(interval)
                    reinitReminder(params)
                }
            }, 1000)
        }
    }
}
