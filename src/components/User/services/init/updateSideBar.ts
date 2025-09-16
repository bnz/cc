import { CommTypes, NEW_MAIL, PLUGIN_PARAMS_STORE_KEY, STANDALONE } from "../../../../constants"
import { Dispatch } from "react"
import { calculateAnswerRatio, setCommHighlightCount } from "../../state"
import { CreateChildSession } from "../../../../redux/actions/userActions"
import { UserState } from "../../UserInterface"
import { getSettings } from "../services/init/getSettings"

export function updateSideBar(state: UserState, dispatch: Dispatch<any>) {
    const raw = sessionStorage.getItem(PLUGIN_PARAMS_STORE_KEY)
    if (!raw) {
        return
    }

    let globalParams: any
    try {
        globalParams = JSON.parse(raw)
    } catch (e) {
        return
    }

    const objectRelation = state.objectRelation.slice()
    if (Array.isArray(globalParams.objectRelation) && typeof globalParams.objectRelation[0] === 'object') {
        objectRelation[0].id = globalParams.objectRelation[0].id ?? undefined
        objectRelation[0].name = globalParams.objectRelation[0].name ?? undefined
    }

    const arr = [CommTypes.notes, NEW_MAIL]
    const available = globalParams.commTypes || {}

    const optional = [
        CommTypes.softphone,
        CommTypes.calls,
        CommTypes.message,
        CommTypes.mailapp,
        CommTypes.chat,
        CommTypes.whatsapp,
        CommTypes.facebook,
        CommTypes.reminder,
    ]

    optional.forEach(function (ct) {
        if (available.includes(ct)) {
            arr.push(ct)
        }
    })

    let commStatic = [...state.commTypesStaticArray]

    if (arr.includes(CommTypes.softphone) && !commStatic.includes(CommTypes.softphone)) {
        commStatic.splice(1, 0, CommTypes.softphone)
    }

    if (globalParams.source === STANDALONE) {
        if (!arr.includes(CommTypes.calls)) {
            commStatic = commStatic.filter(function (i) {
                return i !== CommTypes.calls
            })
        }
        if (!arr.includes(CommTypes.message)) {
            commStatic = commStatic.filter(function (i) {
                return i !== CommTypes.message
            })
        }
        if (state.isMobile) {
            commStatic = commStatic.filter(function (i) {
                return i !== CommTypes.softphone && i !== CommTypes.mailapp
            })
        }
    }

    const newState: Partial<UserState> = {
        commTypesStaticArray: commStatic,
        defaultCommTypesStaticArray: commStatic,
        sessionKey: globalParams.sessionKey || '',
        company: globalParams.company || '',
        language: globalParams.language || '',
        label: globalParams.label || '',
        objectRelation,
        projectType: globalParams.project || 'CMS',
        commTypes: arr,
        bundleUrl: globalParams.bundleUrl || '',
        softphoneInitData: globalParams.softphone?.initData ?? {},
        commCounts: globalParams.commCounts || state.commCounts,
        email: Array.isArray(globalParams.email) ? globalParams.email : state.email,
        phone: Array.isArray(globalParams.phone) ? globalParams.phone : state.phone,
        preselectedEmail: globalParams.additionalParam?.gmail?.preselectedEmail || '',
        isFromBusiness: Boolean(globalParams),
        source: globalParams.source || '',
    }

    dispatch({ type: "SET_STATE", payload: newState })

    const obR = objectRelation
    const hasObjRel = obR[0].id !== undefined && obR[0].name !== undefined && obR[0].id !== '' && obR[0].name !== ''

    if (!hasObjRel) {
        dispatch({ type: "SET_STATE", payload: { isObjectRelation: true } })
    } else {
        const shouldCount = setCommHighlightCount(state, (partial) => dispatch({ type: "SET_STATE", payload: partial }))
        if (shouldCount) {
            calculateAnswerRatio(state, (partial) => dispatch({ type: "SET_STATE", payload: partial }))
        }
    }

    if (!newState.isFromBusiness) {
        document.body.classList.add('entry-point-background-color')
        getSettings(state)
    } else {
        document.body.classList.remove('entry-point-background-color')
    }

    if (newState.sessionKey && newState.sessionKey !== state.oldKey) {
        dispatch({ type: "SET_STATE", payload: { oldKey: newState.sessionKey } })
        CreateChildSession({
            sessionKey: newState.sessionKey,
            bundleUrl: newState.bundleUrl,
        })
    }
}
