import { PLUGIN_PARAMS_STORE_KEY, ADDITIONAL_TRCC_PARAM_STORE_KEY, REMINDER_PLUGIN_PARAM_STORE_KEY } from "../constants"
import type { PluginParams, BusinessObject } from "../typedefs"

export function getPluginParams(): PluginParams | null {
    try {
        const raw = sessionStorage.getItem(PLUGIN_PARAMS_STORE_KEY)
        return raw ? JSON.parse(raw): null
    } catch {
        return null
    }
}

export function setPluginParams(params: PluginParams) {
    sessionStorage.setItem(PLUGIN_PARAMS_STORE_KEY, JSON.stringify(params))
}

export function updatePluginParams(updates: Partial<PluginParams>) {
    const current = getPluginParams()
    if (!current) return
    const updated = { ...current, ...updates }
    setPluginParams(updated)
    return updated
}

export function getAdditionalTrccParam(): BusinessObject | null {
    try {
        const raw = sessionStorage.getItem(ADDITIONAL_TRCC_PARAM_STORE_KEY)
        return raw ? JSON.parse(raw): null
    } catch {
        return null
    }
}

export function setAdditionalTrccParam(params: BusinessObject) {
    sessionStorage.setItem(ADDITIONAL_TRCC_PARAM_STORE_KEY, JSON.stringify(params))
}

export function removeAdditionalTrccParam() {
    sessionStorage.removeItem(ADDITIONAL_TRCC_PARAM_STORE_KEY)
}

export function setReminderPluginParams(params: object) {
    sessionStorage.setItem(REMINDER_PLUGIN_PARAM_STORE_KEY, JSON.stringify(params))
}

export function hasReminderPluginParams(): boolean {
    return sessionStorage.getItem(REMINDER_PLUGIN_PARAM_STORE_KEY) !== null
}
