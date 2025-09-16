import { CSSProperties } from "react"
import { PLUGIN_PARAMS_STORE_KEY, STANDALONE } from "../../constants"

type GlobalParams = {
    style: CSSProperties
    project: string
    source?: typeof STANDALONE
}

export function getPluginParams(): GlobalParams {
    let globalParams: GlobalParams = { style: {}, project: "" }

    try {
        if (sessionStorage.getItem(PLUGIN_PARAMS_STORE_KEY)) {
            globalParams = JSON.parse(sessionStorage.getItem(PLUGIN_PARAMS_STORE_KEY) || "")
        }
    } catch (e) {
        console.log(e)
    }

    return globalParams
}
