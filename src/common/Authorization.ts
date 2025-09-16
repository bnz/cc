import { postRequest } from "../redux/effects/axios"
import { DOAUTH_URL } from "../redux/apiRoutes/apiRoutes"
import { TRCC_PLUGIN_API_URL } from "./constants"
import queryString from "query-string"

const STORAGE_NAME = "authData"

class Authorization {
    authorized: boolean

    constructor() {
        const queryParams = queryString.parse(window.location.search)
        let token = ""
        if (Object.keys(queryParams).length !== 0) {
            token = queryParams.token as string
        }
        this.authorized = !(!localStorage.getItem(STORAGE_NAME) && token === "")
        setInterval(() => {
            void this.doAuth()
        },
        // 1000
            600000
        )
    }

    async doAuth() {
        if (!this.authorized) {
            return false
        }
        try {
            const authData = JSON.parse(localStorage.getItem(STORAGE_NAME) || "")

            if (
                !authData ||
                authData.sessionKey === undefined ||
                authData.sessionKey === null ||
                authData.sessionKey === ""
            ) {
                localStorage.removeItem(STORAGE_NAME)
            } else {
                const resp = await postRequest(`${TRCC_PLUGIN_API_URL}${DOAUTH_URL}`, {
                    sessionKey: authData.sessionKey,
                })
                if (resp.data.authStatus) {
                    authData.user = resp.data.userData
                    localStorage.setItem(STORAGE_NAME, JSON.stringify(authData))
                } else {
                    localStorage.removeItem(STORAGE_NAME)
                }
            }
        } catch (e: any) {
            e.logError(e)
        }
    }

    isAuthorized() {
        return this.authorized
    }
}

export const authorization = new Authorization()
