import useMediaQuery from "@mui/material/useMediaQuery"
import React, { createContext, useContext, useEffect, useState } from "react"
import { defaultValue } from "./defaultValue"
import { AUTH_DATA, CommTypes, NEW_MAIL, PLUGIN_PARAMS_STORE_KEY, STANDALONE } from "../../../constants"
import { clone } from "../../../utils/clone"
import { CommCount, ObjectRelation } from "../UserInterface"
import { insertAt } from "../../../utils/insertAt"
import { createChildSession, getSettings, getThreadsCount } from "../../../redux/effects/user"
import { calculateAnswerRatio, setCommHighlightCount } from "../state"
import { LOCAL_DEV_TRAVEL_URL, STAGE_ENTRY_POINT } from "../../../common/constants"
import { User2 } from "./User2"

const Context = createContext(defaultValue)

type GlobalParams = {
    commTypes: CommTypes[]
    company: string
    language: string
    project: string
    projectType: string
    sessionKey: string
    source: string
    additionalParam: {
        gmail: {
            preselectedEmail: string
        }
    }
    objectRelation: ObjectRelation[]
    label: string
    bundleUrl: string
    softphone: {
        initData: object // TODO
    }
    commCounts: Partial<Record<CommTypes, CommCount | undefined>>
    email: string[]
    phone: string[]
}

export function User2Provider() {
    const isMobile = useMediaQuery("(max-width:480px)")

    console.log("User2Provider:::render")

    const [mainState, setMainState] = useState({ ...defaultValue, isMobile })

    useEffect(function () {
        let globalParams: Partial<GlobalParams> = {}

        try {
            const store = sessionStorage.getItem(PLUGIN_PARAMS_STORE_KEY)
            globalParams = store ? JSON.parse(store || "{}"): {}
            console.log({ globalParams })
        } catch (e) {
            console.log(e)
        }

        setMainState(function (prevState) {
            const cloned = clone(prevState)

            const {
                sessionKey,
                objectRelation,
                commTypes,
                source,
                label,
                language,
                company,
                project,
                bundleUrl,
                softphone,
                commCounts,
                email,
                phone,
                additionalParam,
            } = globalParams

            // --- --- --- --- --- --- --- --- --- --- --- ---

            cloned.isFromBusiness = Boolean(globalParams)
            cloned.isStandalone = source === STANDALONE
            cloned.source = source ?? ""
            cloned.sessionKey = sessionKey || ""
            cloned.company = company || ""
            cloned.language = language || ""
            cloned.label = label || ""
            cloned.projectType = project || "CMS"
            cloned.bundleUrl = bundleUrl || ""
            cloned.softphoneInitData = softphone?.initData ?? {}
            if (commCounts) {
                cloned.commCounts = commCounts
            }
            if (email && Array.isArray(email)) {
                cloned.email = email
            }
            if (phone && Array.isArray(phone)) {
                cloned.phone = phone
            }
            if (additionalParam) {
                cloned.preselectedEmail = additionalParam?.gmail?.preselectedEmail ?? ""
            }

            // --- --- --- --- --- --- --- --- --- --- --- ---

            if (objectRelation && objectRelation.length > 0) {
                const obj: ObjectRelation = {}
                if (objectRelation[0].id) {
                    obj[0].id = objectRelation[0].id
                }
                if (objectRelation[0].name) {
                    obj[0].name = objectRelation[0].name
                }

                cloned.objectRelation = [obj]
            }

            // --- --- --- --- --- --- --- --- --- --- --- ---

            const arr = [CommTypes.notes, NEW_MAIL]

            if (Array.isArray(commTypes) && commTypes.length > 0) {
                const needed = [
                    CommTypes.softphone,
                    CommTypes.calls,
                    CommTypes.message,
                    CommTypes.mailapp,
                    CommTypes.chat,
                    CommTypes.whatsapp,
                    CommTypes.facebook,
                    CommTypes.reminder,
                ]

                arr.push(...needed.map(function (type) {
                    return commTypes.find(function (el: string) {
                        return el === type
                    })
                }).filter(Boolean))
            }

            let commStatic = [...prevState.commTypesStaticArray]

            const allowed = new Set(arr)

            if (allowed.has(CommTypes.softphone)) {
                commStatic = insertAt(commStatic, 1, CommTypes.softphone)
            }

            const toRemove = new Set([
                ...(cloned.isStandalone && !allowed.has(CommTypes.calls) ? [CommTypes.calls]: []),
                ...(cloned.isStandalone && !allowed.has(CommTypes.message) ? [CommTypes.message]: []),
                ...(cloned.isStandalone && cloned.isMobile ? [CommTypes.softphone, CommTypes.mailapp]: []),
            ])

            if (toRemove.size) {
                commStatic = commStatic.filter(item => !toRemove.has(item))
            }

            cloned.commTypesStaticArray = commStatic
            cloned.defaultCommTypesStaticArray = commStatic
            cloned.commTypes = arr

            // --- --- --- --- --- --- --- --- --- --- --- ---

            if (sessionKey && cloned.oldKey !== sessionKey) {
                cloned.oldKey = sessionKey

                if (cloned.objectRelation?.length > 0 && cloned.objectRelation[0]?.id && cloned.objectRelation[0]?.name) {
                    cloned.isObjectRelation = true
                } else {
                    const storage = localStorage.getItem(AUTH_DATA)

                    let authData: {
                        id: number
                        sessionKey: string
                        session: string
                    } = storage !== null ? JSON.parse(storage || "{}"): {}

                    if ((authData && authData.sessionKey) || authData.session) {
                        getThreadsCount({
                            sessionKey,
                            userIds: authData ? [authData.id]: [3959],
                            id: cloned.objectRelation[0].id,
                            name: cloned.objectRelation[0].name,
                        }).then(function (res) {
                            return res
                        }).then((response) => {
                            cloned.threadsGroupCount = response.data
                        })
                    }

                    const shouldCalcRatio = setCommHighlightCount({
                        commTypes: cloned.commTypes,
                        commCounts: cloned.commCounts,
                        checkPercentage: cloned.checkPercentage,
                    }, function (partial) {
                        cloned = { ...cloned, partial }
                    })
                    if (shouldCalcRatio) {
                        calculateAnswerRatio({
                            commCounts: cloned.commCounts,
                            commTypes: cloned.commTypes,
                            highlight: cloned.highlight,
                        }, function (partial) {
                            cloned = { ...cloned, partial }
                        })
                    }
                }

                if (!cloned.isFromBusiness) {
                    document.getElementsByTagName("body")[0].classList.add("entry-point-background-color")

                    let url
                    if (!(window.location.hostname.includes(STAGE_ENTRY_POINT) || window.location.hostname.includes(LOCAL_DEV_TRAVEL_URL))) {
                        url = window.location.origin.replace("center", "plugin")
                    } else {
                        // TODO ?????
                    }

                    if (cloned.projectType) {
                        getSettings({ projectType: cloned.projectType }, url).then(function (res) {
                            return res
                        }).then(function (response) {
                            cloned.settingsData = response.data
                        })
                    }

                } else {
                    document.getElementsByTagName("body")[0].classList.remove("entry-point-background-color")
                }

                if (cloned.sessionKey) {
                    createChildSession({
                        sessionKey: cloned.sessionKey,
                        bundleUrl: cloned.bundleUrl,
                    }).then(function (res) {
                        return res
                    }).then(function (response) {
                        cloned.dashboardData = response.data
                    })
                }
            }

            return cloned
        })

    }, [setMainState])

    console.log("User2Provider", { sessionKey: mainState.sessionKey })

    return (
        <Context.Provider value={mainState}>
            <User2 />
        </Context.Provider>
    )
}

export function useUserContext() {
    return useContext(Context)
}
