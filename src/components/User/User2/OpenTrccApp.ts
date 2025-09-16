import { useEffect } from "react"
import { CommTypes, CUSTOM_PAYLOAD_EVENT, NEW_MAIL, STANDALONE, TRCC_STANDALONE } from "../../../constants"
import { hideTrccMainPage } from "../../../plugin/loader"
import { useUserContext } from "./User2Provider"

type OpenTrccAppProps = {
    project: string
    ref: any // TODO FIXME
    companyName: string
    composerOnly?: boolean
    additionalDetail: { composerOnly?: any; email?: any; companyName?: any }
}

let tempCOUNT = 0

export function OpenTrccApp() {

    const {
        commTypes, trccPluginLoaded, menuType, source, sessionKey,

        objectRelation,

    } = useUserContext()

    console.log("!!!!!", { sessionKey, objectRelation })

    useEffect(function () {
        tempCOUNT++

        if (tempCOUNT > 1) {
            console.warn("DEFINE openTrccApp", { tempCOUNT })
        } else {
            console.log("DEFINE openTrccApp")
        }


        window.openTrccApp = (params: OpenTrccAppProps, action: string = "") => {
            if (!params.project) {
                return // TODO FIXME
            }

            const hasAccess = commTypes.includes(params.project)

            let scriptLoadCommType = params.project

            if (params.project === CommTypes.whatsapp || params.project === CommTypes.facebook) {
                scriptLoadCommType = CommTypes.chat
            }

            const isScriptLoaded = trccPluginLoaded.includes(scriptLoadCommType)

            if (hasAccess && isScriptLoaded) {
                switch (params.project) {
                    case CommTypes.mailapp:
                        console.log("this.showDetails", params.project, {
                            email: params.ref,
                            companyName: params.companyName || "",
                            composerOnly: params.composerOnly ?? false,
                            source: source === STANDALONE ? TRCC_STANDALONE: "",
                        })
                        // this.showDetails(params.project, {
                        //     email: params.ref,
                        //     companyName: params.companyName || "",
                        //     composerOnly: params.composerOnly ?? false,
                        //     source: source === STANDALONE ? TRCC_STANDALONE: "",
                        // })
                        break

                    case NEW_MAIL:
                        console.log("this.showDetails", params.project, {
                            email: params.ref,
                            companyName: params.companyName ? params.companyName: "",
                            source: source === STANDALONE ? TRCC_STANDALONE: "",
                        })

                        // this.showDetails(params.project, {
                        //     email: params.ref,
                        //     companyName: params.companyName ? params.companyName: "",
                        //     source: source === STANDALONE ? TRCC_STANDALONE: "",
                        // })
                        break

                    case CommTypes.reminder:
                        if (params.ref && params.ref !== "") {
                            document.dispatchEvent(
                                new CustomEvent(CUSTOM_PAYLOAD_EVENT, {
                                    detail: JSON.stringify({
                                        reminder_id: params.ref ? params.ref: "",
                                    }),
                                }),
                            )
                            hideTrccMainPage()
                        } else if (!menuType.includes(params.project)) {
                            // this.callSetMenuType(params.project)
                            console.log("this.callSetMenuType", params.project)
                        }
                        break

                    case CommTypes.softphone:
                        // this.showDetails(params.project)
                        console.log("this.showDetails", params.project)

                        if (params.ref && params.ref !== "") {
                            // this.callSetMenuType(params.project)
                            console.log("this.callSetMenuType", params.project)

                            window.VoipWebRTC.makeCall({ uid: params.ref })
                        } else {
                            document.getElementById(CommTypes.softphone)?.click()
                        }
                        break

                    case CommTypes.chat:
                    case CommTypes.whatsapp:
                    case CommTypes.facebook:
                        // this.callSetMenuType(params.project, action)
                        console.log("this.callSetMenuType", params.project, action)
                        // this.showDetails(params.project, params.additionalDetail)
                        console.log("this.showDetails", params.project, params.additionalDetail)
                        break
                }
            }

            return { access: hasAccess, scriptLoaded: isScriptLoaded }

        }

    }, [commTypes])

    return null
}
