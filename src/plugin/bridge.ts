import { loadSubApplication } from "./loader"
import { EVENT_TRCC_PLUGIN_SESSION_STORAGE, STANDALONE } from "../constants"
import type { PluginParams } from "../typedefs"
import { validateBusinessObject } from "./validator"
import { reloadSubApplication } from "./reload"
import {
    getPluginParams,
    removeAdditionalTrccParam,
    setAdditionalTrccParam,
    setPluginParams,
    updatePluginParams,
} from "./session"

let pluginParams: PluginParams = {
    sessionKey: "",
    project: "",
    commTypes: [],
    label: "",
    objectRelation: [],
}

export function initTrccPlugin(params: PluginParams) {
    removeAdditionalTrccParam()
    pluginParams = params
    setPluginParams(params)

    if (params.source === STANDALONE) {
        window.loadThemeParamInTrcc?.("light")
    }

    loadSubApplication(pluginParams, params)
}

export function updateTrccParams(params: Partial<PluginParams>) {
    try {
        const parsed = updatePluginParams(params)
        if (!parsed) return
        window.dispatchEvent(new CustomEvent(EVENT_TRCC_PLUGIN_SESSION_STORAGE))
        reloadSubApplication(parsed)
    } catch (e) {
        console.log(e)
    }
}

export function additionalTrccParam(params?: any) {
    try {
        if (!params) {
            removeAdditionalTrccParam()
            return
        }

        const pluginParams = getPluginParams()
        if (pluginParams?.objectRelation?.length && !validateBusinessObject(params)) {
            console.log("TRCC Additional Params", params)
            setAdditionalTrccParam(params)
        }
    } catch (e) {
        console.log(e)
    }
}
