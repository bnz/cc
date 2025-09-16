import { Dispatch, Reducer, useReducer } from "react"
import type { UserState } from "../UserInterface"
import { defaultCommTypeArray } from "../../../constants"

const initialState: UserState = {
    mailAppPlugin: undefined,
    showMailContainer: false,
    isModalOpen: false,
    offset: 0,
    limit: 20,
    commType: "",
    sourceList: [{ id: "all", name: "all" }],
    threads: [],
    threadsGroupCountResponse: { count: 0, groupCount: 0 },
    gmailCount: {},
    gmailCountError: {},
    getMessageDataSuccess: [],
    threadMessageIdData: {},
    messageDataByThread: [],
    scrolling: true,
    isLoading: true,
    data: {},
    dashboardData: undefined,
    sessionKey: "",
    company: "",
    language: "",
    label: "",
    objectRelation: [{ name: undefined, id: undefined }],
    projectType: "CMS",
    commTypesStaticArray: defaultCommTypeArray,
    defaultCommTypesStaticArray: defaultCommTypeArray,
    commTypes: [],
    bundleUrl: "",
    style: {},
    isObjectRelation: false,
    isFromBusiness: false,
    isBusiness: false,
    hostUrl: "",
    commCounts: {
        softphone: { to: 0, from: 0 },
        calls: { to: 0, from: 0 },
        message: { to: 0, from: 0 },
        mail: { to: 0, from: 0 },
        chat: { to: 0, from: 0 },
        whatsapp: { to: 0, from: 0 },
        facebook: { to: 0, from: 0 },
    },
    highlight: {},
    commHighlightCount: 0,
    email: [],
    phone: [],
    preselectedEmail: "",
    emailByUid: {},
    emailByUidError: {},
    emailByUrl: {},
    emailByUrlError: {},
    disabledMailIcon: false,
    chatInit: false,
    newChatInit: false,
    checkPercentage: false,
    unreadChatCount: 0,
    unreadWhatsappCount: 0,
    unreadFacebookCount: 0,
    unreadNotificationCount: 0,
    softphoneInitData: {},
    initSoftphone: false,
    displayTrccMainPage: false,
    displayMsntHistory: true,
    menuType: [],
    source: "",
    trccPluginLoaded: [],
    viewMore: false,
    isMenuMinimize: false,
    displayNewMailApp: false,
    newChatMenuType: "",
    displayNewChatApp: true,
    oldKey: "",
    listLoader: false,
}

type Action =
    | { type: "SET_STATE"; payload: Partial<UserState> }
    | { type: "RESET" }

function reducer(state: UserState, action: Action): UserState {
    switch (action.type) {
        case "SET_STATE":
            return { ...state, ...action.payload }
        case "RESET":
            return initialState
        default:
            return state
    }
}

function init(initial: UserState): UserState {
    return initial
}

export function useUserReducer(): [UserState, Dispatch<Action>] {
    return useReducer(reducer, initialState, init)
}
