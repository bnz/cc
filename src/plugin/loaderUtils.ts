import type { LoadCommAppParam } from "../typedefs"
import { EVENT_TRCC_PLUGIN_LOADED } from "../constants"

export function loadAppCommon(param: LoadCommAppParam, callback?: (payload?: any) => void) {
    const script = document.createElement("script")
    script.src = param.url
    script.defer = true
    script.type = "module"
    document.head.appendChild(script)

    script.onload = function () {
        window.dispatchEvent(
            new CustomEvent(EVENT_TRCC_PLUGIN_LOADED, {
                detail: { commType: param.commType },
            }),
        )

        callback?.(param.callbackPayload)

        if (param.eventName) {
            window.dispatchEvent(
                new CustomEvent(param.eventName, {
                    detail: {
                        commType: param.commType,
                        scriptLoadCommType: param.scriptLoadCommType,
                        payload: param.payload,
                    },
                }),
            )
        }

        console.log(`${param.commType} APP loaded successfully!`)
    }
}
