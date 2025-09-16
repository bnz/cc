import React, { CSSProperties, Fragment } from "react"
import { SideBar } from "./Thread/SideBar/SideBar"
import { connector, type ReduxProps } from "./state"
import "./User.scss"
import useMediaQuery from "@mui/material/useMediaQuery"
import Modal from "@mui/material/Modal"
import Backdrop from "@mui/material/Backdrop"
import { authorization as Authorization } from "../../common/Authorization"
import { chatConfigParam } from '../../common/util'

import {
    CHAT_APP_HEIGHT,
    commTypeDisableTitle,
    LOCAL_DEV_TRAVEL_URL,
    MAIL_URL,
    MAIN_PAGE_URL,
    NEW_BUNDLE_URL,
    NEW_CHAT_LOADER_URL,
    STAGE_ENTRY_POINT,
    WHATSAPP_APP_HEIGHT,
} from '../../common/constants'
import {
    AUTH_DATA,
    chatCommType,
    CommTypes,
    CUSTOM_PAYLOAD_EVENT,
    defaultCommTypeArray,
    emcProject,
    emcProjectMapping,
    EVENT_TRCC_PLUGIN_LOADED,
    // NEW_CHAT,
    NEW_MAIL,
    PLUGIN_PARAMS_STORE_KEY,
    roles,
    STANDALONE,
    TRCC_STANDALONE,
} from "../../constants"
import type {
    DashboardData,
    MailAppPluginInterface,
    MailappPluginParam,
    MailappSettingObjectRelation,
    NewChatConfig,
    NewMailAppPluginInterface,
    ObjectRelation,
    UserProps,
    UserState,
} from "./UserInterface"
import { SideBarContext } from "./Thread/SideBar/SideBarProvider"
import { CommTypesAndOther } from "./Thread/SideBar/typedefs"
import {
    addGlobalListeners, removeGlobalListeners,
    fallbackMSNTNotification,
    handleMSNTNotification,
    loadChatPlugin,
    // loadReminderPlugin,
    createStandaloneContainer, ensureContainerIsMounted, retryAppendContainer,
    clearElementContent,
    getCloseButtonFromMailApp, hideElementByClass,
    showElementByClass,
    toggleModalBackdrop,
} from "./helpers"

import {
    openChatApp,
    initChatApp,
    triggerChatOpenByEvent,
    initNewChatApp,
    initNotification,
    initSoftphoneApp,
    initPhone, initNotificationApp,
} from "./services"
import { UserNewAndImproved } from "./UserNewAndImproved"
import { setCommHighlightCount, calculateAnswerRatio } from "./state"
import { useUserReducer } from "./hooks/useUserReducer"
import UserFC from "./UserFC"
import { hideReminderModal, toggleReminderModal } from "../../plugin/dom"
import { loadTrccMainPage, hideTrccMainPage, showTrccMainPage } from "../../plugin/loader"
import { hideAllStandalone } from "./helpers/uiHelpers"
import {
    createChildSession, getAvailableMailboxes,
    getByThreadMessageId,
    getEmailByUid, getEmailByUrl,
    getGmailCount, getMessageData,
    getSettings, getThreadsCount, readNotification,
} from "../../redux/effects/user"

declare global {
    interface Window {
        openTrccApp(params: any): void
        VoipWebRTC: {
            makeCall(params: { uid: string }): void
            init(params: any): Promise<any>
        }
        trccStandaloneEvent(params: { type: string, value: boolean }): void
        initTrccMainPagePlugin(params: any): void
        messengerServiceNotification: {
            createRootElement(element: HTMLElement): void
            loader(config: any): void
        }
        MailPlugin2: new (params: { [key: string]: any }) => NewMailAppPluginInterface
        MailPlugin: new (params: { [key: string]: any }) => MailAppPluginInterface
        messengerService: {
            createChatEl(element: HTMLElement): void
            loader(config: any): void
            api: {
                setHistoryModalPosition(element: HTMLElement | null): void
                toggleMainWindow(commType: any): void
                addBusinessObject(param: any): void
                topicInitialOpenByEvents(params: any): void
            }
        }
        chatApp: {
            setHistoryModalPositionByCords(right: number, top: number): void
        }
        closeBox(): void
        openReminderDayView(): void
        trccMenuApplicationOnToggle(state: boolean): void
        trccNotificationEvent(params: { [key: string]: any }): void
        initChat(params: NewChatConfig): void
        closeBox(): void
    }
}

export class User extends React.Component<UserProps, UserState> {

    timer: NodeJS.Timeout | string | number | undefined = undefined

    objectRelation: ObjectRelation[] = [
        {
            name: undefined,
            id: undefined,
        },
    ]

    isStandalone: boolean = false

    constructor(props: UserProps) {
        super(props)

        // console.log(props)

        this.state = {
            mailAppPlugin: undefined,
            showMailContainer: false,
            isModalOpen: false,
            offset: 0,
            limit: 20,
            commType: '',
            sourceList: [{ id: 'all', name: 'all' }],
            threads: [],
            threadsGroupCountResponse: {
                count: 0,
                groupCount: 0,
            },
            gmailCount: {},
            gmailCountError: {},
            getMessageDataSuccess: [],
            threadMessageIdData: {},
            messageDataByThread: [],
            scrolling: true,
            isLoading: true,
            data: {},
            dashboardData: undefined,
            sessionKey: '',
            company: '',
            language: '',
            label: '',
            objectRelation: this.objectRelation,
            projectType: 'CMS', // To Call Settings API with default project name
            commTypesStaticArray: defaultCommTypeArray,
            defaultCommTypesStaticArray: defaultCommTypeArray,
            commTypes: [],
            bundleUrl: '',
            style: {},
            isObjectRelation: false,
            isFromBusiness: false,
            isBusiness: false,
            hostUrl: '',
            commCounts: {
                softphone: {
                    to: 0,
                    from: 0,
                },
                calls: {
                    to: 0,
                    from: 0,
                },
                message: {
                    to: 0,
                    from: 0,
                },
                mail: {
                    to: 0,
                    from: 0,
                },
                chat: {
                    to: 0,
                    from: 0,
                },
                whatsapp: {
                    to: 0,
                    from: 0,
                },
                facebook: {
                    to: 0,
                    from: 0,
                },
            },
            highlight: {},
            commHighlightCount: 0,
            email: [],
            phone: [],
            preselectedEmail: '',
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
            source: '',
            trccPluginLoaded: [],
            viewMore: false,
            isMenuMinimize: false,
            displayNewMailApp: false,
            newChatMenuType: '' as CommTypesAndOther,
            displayNewChatApp: true,
            oldKey: '',
            listLoader: false,
        }

        this.showDetails = this.showDetails.bind(this)
        this.callSetMenuType = this.callSetMenuType.bind(this)
        this.handleChangeSource = this.handleChangeSource.bind(this)
        this.showUnreadMessages = this.showUnreadMessages.bind(this)
        this.getByThreadMessageId = this.getByThreadMessageId.bind(this)
        this.closeMail = this.closeMail.bind(this)
        this.notificationEvent = this.notificationEvent.bind(this)
        this.openChatApp = this.openChatApp.bind(this)
        this.callSetNewChatMenuType = this.callSetNewChatMenuType.bind(this)

        Authorization.isAuthorized()
    }

    handleReadNotification = (
        dashboardData?: DashboardData,
        sessionKey?: string,
        msnt?: any,
        interval?: NodeJS.Timeout | string | number | undefined,
    ) => {
        if (dashboardData) {
            if (interval) {
                clearInterval(interval)
            }


            // TODO ??
            void readNotification({ userId: dashboardData.user?.id, sessionKey, id: msnt[0].id })

            return true
        }

        return false
    }

    handleNotificationEvent = (event: any) => {
        if (this.state.source !== 'standalone') {
            return
        }

        const { commType, scriptLoadCommType, payload } = event.detail

        switch (commType) {
            case CommTypes.chat:
                triggerChatOpenByEvent(scriptLoadCommType as CommTypes, payload)
                break

            case CommTypes.reminder:
                const data = Object.values(payload?.[0] || {})[0] as { id: string }
                if (data?.id) {
                    document.dispatchEvent(new CustomEvent(CUSTOM_PAYLOAD_EVENT, {
                        detail: JSON.stringify({ reminder_id: data.id }),
                    }))
                }
                break

            default:
                console.log(`Unhandled commType in handleNotificationEvent: ${commType}`)
        }
    }

    closeTrccAppCallback = (event: any) => {
        const param = event as CustomEvent<{ project: string }>
        console.log('close event', param.detail.project, this.state.menuType.includes(param.detail.project as CommTypes))

        if (!this.isStandalone && param.detail.project === CommTypes.notification) {
            return false
        }

        const isChatEvent = this.state.menuType.filter(function (value) {
            return chatCommType.includes(value)
        })

        const appName = param.detail.project === CommTypes.chat && isChatEvent.length > 0 ? isChatEvent[0]: param.detail.project
        this.callSetMenuType(appName as CommTypes, 'close')

        if (appName === "mainPage") {
            hideTrccMainPage()

            // } else if (appName === "mail") {
            //   const node = document.querySelector(".new-mail-modal.mail-app-section");
            //   if (node?.hasChildNodes()) {
            //     node.parentNode?.removeChild(node);
            //     document.querySelector('.modal-backdrop')?.classList.remove('in');
            //   }
        }
    }

    trccPluginLoadedCallback = (e: any) => {
        const event = e as CustomEvent<{ commType: CommTypes }>

        if (event.detail.commType) {

            this.setState(function (prevState) {
                return {
                    trccPluginLoaded: [
                        ...prevState.trccPluginLoaded,
                        event.detail.commType,
                    ],
                } as UserState
            })

            switch (event.detail.commType) {

                case "softphone":
                    if (!this.state.initSoftphone) {
                        initSoftphoneApp({
                            isStandalone: this.isStandalone,
                            sessionKey: this.state.sessionKey,
                            softphoneInitData: this.state.softphoneInitData,
                        })
                        this.setState({ initSoftphone: true } as UserState)
                    }
                    break

                case "chat":
                    if (!this.state.chatInit) {
                        this.initChatApp()
                    }
                    break
            }
        }
    }

    handleMessengerChat = (event: any) => {
        const data = event as CustomEvent<{ unread: number }>
        this.setState({
            unreadChatCount: data.detail.unread ? data.detail.unread: 0,
        } as UserState)
    }

    handleMessengerWhatsapp = (event: any) => {
        const data = event as CustomEvent<{ unread: number }>
        this.setState({
            unreadWhatsappCount: data.detail.unread ? data.detail.unread: 0,
        } as UserState)
    }

    handleMessengerFacebook = (event: any) => {
        const data = event as CustomEvent<{ unread: number }>
        this.setState({
            unreadFacebookCount: data.detail.unread ? data.detail.unread: 0,
        } as UserState)
    }

    handleNotificationCount = (event: any) => {
        const data = event as CustomEvent<number>
        console.log('msntUnreadNotificationCount triggered', data.detail) //TODO: will remove
        this.setState({
            unreadNotificationCount: data.detail ? data.detail: 0,
        } as UserState)
    }

    updateSideBar = () => {

        let globalParams =
            sessionStorage.getItem(PLUGIN_PARAMS_STORE_KEY) !== null
                ? JSON.parse(sessionStorage.getItem(PLUGIN_PARAMS_STORE_KEY) || "")
                : ''

        if (
            globalParams &&
            typeof globalParams.objectRelation !== 'undefined' &&
            Array.isArray(globalParams.objectRelation) &&
            globalParams.objectRelation.length > 0 &&
            typeof globalParams.objectRelation[0] === 'object'
        ) {
            this.objectRelation[0].id =
                typeof globalParams.objectRelation[0].id !== 'undefined'
                    ? globalParams.objectRelation[0].id
                    : undefined
            this.objectRelation[0].name =
                typeof globalParams.objectRelation[0].name !== 'undefined'
                    ? globalParams.objectRelation[0].name
                    : undefined
        }
        let commTypes = globalParams.commTypes

        // console.log({ commTypes })

        const arr = [CommTypes.notes, NEW_MAIL]

        if (commTypes && Object.keys(commTypes).length > 0) {
            arr.push(commTypes.find((element: string) => element === CommTypes.softphone))
            arr.push(commTypes.find((element: string) => element === CommTypes.calls))
            arr.push(commTypes.find((element: string) => element === CommTypes.message))
            arr.push(commTypes.find((element: string) => element === CommTypes.mailapp))
            arr.push(commTypes.find((element: string) => element === CommTypes.chat))
            arr.push(commTypes.find((element: string) => element === CommTypes.whatsapp))
            arr.push(commTypes.find((element: string) => element === CommTypes.facebook))
            arr.push(commTypes.find((element: string) => element === CommTypes.reminder))
        }

        let commStatic = this.state.commTypesStaticArray
        if (arr.includes(CommTypes.softphone) && !commStatic.includes(CommTypes.softphone)) {
            commStatic.splice(1, 0, CommTypes.softphone)
        }
        //For Standalone application - remove calls and message from TRCC Menu if not passed
        if (
            globalParams &&
            typeof globalParams.source !== "undefined" &&
            globalParams.source === STANDALONE
        ) {
            this.isStandalone = globalParams.source === STANDALONE
            if (!arr.includes(CommTypes.calls)) {
                commStatic = commStatic.filter((item) => item !== CommTypes.calls)
            }
            if (!arr.includes(CommTypes.message)) {
                commStatic = commStatic.filter((item) => item !== CommTypes.message)
            }
            if (this.props.isMobile) {
                commStatic = commStatic.filter((item) => item !== CommTypes.softphone)
                commStatic = commStatic.filter((item) => item !== CommTypes.mailapp)

            }
        }

        this.setState({
            commTypesStaticArray: commStatic,
            defaultCommTypesStaticArray: commStatic,
            sessionKey: globalParams ? globalParams.sessionKey: '',
            company: globalParams ? globalParams.company: '',
            language: globalParams ? globalParams.language: '',
            label: globalParams ? globalParams.label: '',
            objectRelation: this.objectRelation,
            projectType: globalParams ? globalParams.project: 'CMS', // To Call Settings API with default project name
            commTypes: arr,
            bundleUrl: globalParams ? globalParams.bundleUrl: '',
            softphoneInitData:
                globalParams &&
                globalParams.softphone &&
                globalParams.softphone.initData &&
                typeof globalParams.softphone.initData == 'object'
                    ? globalParams.softphone.initData
                    : {},
            commCounts:
                globalParams && typeof globalParams.commCounts !== 'undefined'
                    ? globalParams.commCounts
                    : this.state.commCounts,
            email:
                globalParams &&
                typeof globalParams.email !== 'undefined' &&
                Array.isArray(globalParams.email)
                    ? globalParams.email
                    : this.state.email,
            phone:
                globalParams &&
                typeof globalParams.phone !== 'undefined' &&
                Array.isArray(globalParams.phone)
                    ? globalParams.phone
                    : this.state.phone,

            preselectedEmail:
                globalParams &&
                globalParams.additionalParam &&
                typeof globalParams.additionalParam == "object" &&
                "gmail" in globalParams.additionalParam &&
                typeof globalParams.additionalParam.gmail == "object" &&
                "preselectedEmail" in globalParams.additionalParam.gmail
                    ? globalParams.additionalParam.gmail.preselectedEmail
                    : "",
            // style: globalParams ? globalParams.style : "",

            isFromBusiness: Boolean(globalParams),

            source:
                globalParams && typeof globalParams.source !== "undefined"
                    ? globalParams.source
                    : "",
        } as UserState, () => {
            clearInterval(this.timer)
            if (this.state.oldKey !== this.state.sessionKey) {
                this.setState({ oldKey: this.state.sessionKey } as UserState)

                console.log('TRCC Init App Show', globalParams)
                const obR = this.state.objectRelation

                // console.log(this.state.objectRelation)

                if (
                    !(
                        typeof obR !== 'undefined' &&
                        obR.length > 0 &&
                        typeof obR[0].id !== 'undefined' &&
                        obR[0].id !== '' &&
                        typeof obR[0].name !== 'undefined' &&
                        obR[0].name !== '' &&
                        obR[0].id !== undefined &&
                        obR[0].name !== undefined
                    )
                ) {
                    this.setState({ isObjectRelation: true } as UserState)
                } else {
                    this.getThreadsCount()
                    const shouldCalcRatio = setCommHighlightCount(this.state, (partial) => this.setState(partial as UserState))
                    if (shouldCalcRatio) {
                        calculateAnswerRatio(this.state, (partial) => this.setState(partial as UserState))
                    }
                }
                if (!this.state.isFromBusiness) {
                    document.getElementsByTagName('body')[0].classList.add('entry-point-background-color')
                    this.getSettings()
                } else {
                    document.getElementsByTagName('body')[0].classList.remove('entry-point-background-color')
                }
                if (this.state.sessionKey) {
                    this.createChildSession()
                }
            }
        })
    }

    setViewMore = (expand: boolean) => {
        this.setState(function (prevState) {
            return {
                ...prevState,
                viewMore: !expand,
                isMenuMinimize: false,
            }
        })
        if (window.trccStandaloneEvent) {
            window.trccStandaloneEvent({
                type: "menuExpand",
                value: !expand,
            })
        }
    }

    onMenuMinimize = (e: { stopPropagation: () => void }) => {
        e.stopPropagation()
        const val = !this.state.isMenuMinimize
        this.setState({ isMenuMinimize: val } as UserState)
        if (window.trccStandaloneEvent) {
            window.trccStandaloneEvent({
                type: "menuMinimize",
                value: val,
            })
        }
        e.stopPropagation()
    }

    initSoftphoneApp = () => {
        if (
            !this.state.initSoftphone &&
            typeof window != "undefined" &&
            window.VoipWebRTC != null &&
            document.getElementById("softphonedisabled") != null &&
            typeof window.VoipWebRTC !== "undefined" &&
            this.state.sessionKey
        ) {
            if (this.isStandalone) {
                const element = createStandaloneContainer("softphone", 1)
                const success = ensureContainerIsMounted(element)
                if (!success) {
                    retryAppendContainer(element, "trccApplicationOuter", { current: null })
                }
            }

            this.setState({ initSoftphone: true } as UserState)
            const initParam = {
                ...(this.isStandalone && {
                    container: document.getElementById("softphoneContainer"),
                    styles: { width: "100%", height: "100%", boxShadow: "none" },
                    manualCloseOnly: true,
                }),
                button: document.getElementById("softphonedisabled"),
                authorization: {
                    sessionKey: this.state.sessionKey,
                },
                ...this.state.softphoneInitData,
            }
            console.log(initParam)
            window.VoipWebRTC.init(initParam).then((app) => {
            })
        }
    }

    getThreadsCount = () => {
        let authData =
            localStorage.getItem(AUTH_DATA) !== null
                ? JSON.parse(localStorage.getItem(AUTH_DATA) || "")
                : ''
        if ((authData && authData.sessionKey) || authData.session) {
            getThreadsCount({
                sessionKey: this.state.sessionKey,
                userIds: authData ? [authData.id]: [3959],
                id: this.state.objectRelation[0].id,
                name: this.state.objectRelation[0].name,
            }).then(function (res) {
                return res
            }).then((response) => {
                this.setState({ threadsGroupCount: response.data } as UserState)
            })

        }
    }

    getEmailByUid(email: string) {
        this.setState({ disabledMailIcon: true } as UserState, () => {
            getEmailByUid(email).then(function (res) {
                return res
            }).then((response) => {
                this.setState({ emailByUid: response.data } as UserState)
            })
        })
    }

    isNumeric(value: string | number) {
        return /^\d+$/.test(value.toString())
    }

    gmailCount() {
        if (
            this.state.objectRelation &&
            this.state.objectRelation.length > 0 &&
            Array.isArray(this.state.objectRelation) &&
            this.state.objectRelation[0].id &&
            this.state.objectRelation[0].name &&
            this.state.email.length > 0
        ) {
            getGmailCount({
                id: this.state.objectRelation[0].id,
                name: this.state.objectRelation[0].name,
                email: this.state.email,
            }).then(function (res) {
                return res
            }).then((response) => {
                this.setState({ gmailCount: response.data } as UserState)
            })
        }
    }

    getSettings() {
        let url
        if (
            !(
                window.location.hostname.includes(STAGE_ENTRY_POINT) ||
                window.location.hostname.includes(LOCAL_DEV_TRAVEL_URL)
            )
        ) {
            url = window.location.origin
            url = url.replace('center', 'plugin')
        }
        if (this.state.projectType) {
            getSettings({ projectType: this.state.projectType }, url).then(function (res) {
                return res
            }).then((response) => {
                this.setState({ settingsData: response.data } as UserState)
            })
        }
    }

    createChildSession() {
        createChildSession({
            sessionKey: this.state.sessionKey,
            bundleUrl: this.state.bundleUrl,
        }).then(function (res) {
            return res
        }).then((response) => {
            this.setState({ dashboardData: response.data } as UserState)
        })
    }

    handleScroll = () => {
        const lastLi = document.querySelector('tbody.table-body > tr:last-child')
        if (lastLi instanceof HTMLElement) {
            const lastLiOffset = lastLi.offsetTop + lastLi.clientHeight
            const pageOffset = window.pageYOffset + window.innerHeight
            if (pageOffset > lastLiOffset && this.state.scrolling) {
                this.loadMore('list')
            }
        }
    }

    loadMore = (type: string) => {
        if (!this.props.listLoader) {
            this.setState((prevState: UserState) => {
                return {
                    offset: this.state.offset + prevState.limit,
                    limit: prevState.limit + 20,
                } as UserState
            }, () => this.getAvailableMailboxes(type))
        }
    }

    handleChangeSource(event: { target: { name: string; checked: boolean | undefined } }) {
        const sourceList = [...this.state.sourceList]
        sourceList.forEach((value, index) => {
            if (event.target.name === value.id) {
                return (sourceList[index].checked = event.target.checked)
            } else {
                return null
            }
        })
        this.setState({
            sourceList: sourceList,
        } as UserState)
    }

    getAvailableMailboxes(loaderType: any) {
        getAvailableMailboxes({
            userIds: [20145],
            offset: this.state.offset,
            limit: this.state.limit,
        }).then(function (res) {
            return res
        }).then((response) => {
            this.setState({ mailBoxData: response.data } as UserState)
        })
    }

    initNewMailApp(additionalDetail: { composerOnly?: any; email?: any; companyName?: any }) {

        const company = this.state.company
        const plugin = new window.MailPlugin2(
            document.createElement("div"),
            {
                hostUrl: this.state.hostUrl,
                businessSessionKey: this.state.sessionKey,
                getTokenUrl: '/token/mailToken',
            })
        const composeMail = !!(typeof additionalDetail.composerOnly !== "undefined" && additionalDetail.composerOnly)

        console.log({ composeMail })

        let settingObjectRelation: MailappSettingObjectRelation = {}
        const { objectRelation } = this.state

        if (objectRelation?.[0]?.id && objectRelation?.[0]?.name) {
            for (const { id, name } of objectRelation) {
                if (name && id) {
                    settingObjectRelation[name || ""] = id
                }
            }
        }
        const userId = this.state.dashboardData?.user?.id
        if (userId !== undefined) {
            settingObjectRelation.userID = parseInt((userId || "").toString())
        }

        let pluginParams: MailappPluginParam = {
            project: this.state.projectType,
            company: "",
            destroyOnClose: false,
            businessSessionKey: this.state.sessionKey,
            settings: settingObjectRelation,
            showCloseIcon: !this.isStandalone,
            filters: [
                {
                    label: this.state.label,
                    objectRelations:
                        this.state.objectRelation[0].id !== undefined &&
                        this.state.objectRelation[0].name !== undefined
                            ? this.state.objectRelation
                            : [],
                    templateFilter: {
                        language: this.state.language,
                    },
                },
            ],
        }

        if (additionalDetail && additionalDetail.email) {
            pluginParams.preselectedEmail = additionalDetail.email
        }
        if (typeof additionalDetail.email === "undefined" && this.state.preselectedEmail) {
            pluginParams.preselectedEmail = this.state.preselectedEmail
        }
        if (additionalDetail && additionalDetail.companyName && additionalDetail.companyName !== "") {
            pluginParams.company = additionalDetail.companyName
            pluginParams.filters[0].templateFilter.company = additionalDetail.companyName
        }

        if (composeMail) {
            pluginParams.showComposerOnly = additionalDetail.composerOnly
        }

        if (typeof additionalDetail.email === "undefined" && company) {
            pluginParams.company = company
            pluginParams.filters[0].templateFilter.company = company
        }
        this.setState({ mailAppPlugin: plugin } as UserState)
        if (composeMail) {
            let container = document.createElement("div")
            container.classList.add("email-modal compose-mail-section")
            document.getElementsByClassName("communication-center")[0].appendChild(container)
            container.appendChild(plugin.get())

            console.log("!!!!!! composeMail")

        } else if (!this.isStandalone) {

            console.log("!!!!!! !this.isStandalone")

            let container = document.querySelector("new-mail-modal")

            if (!container || (container && !container?.classList.contains("mail-app-section"))) {
                container = document.createElement("div")
                container?.classList.add("new-mail-modal mail-app-section")
                document.getElementsByClassName('communication-center')[0].appendChild(container as HTMLElement)
            }
            (container as HTMLElement).appendChild(plugin.get())
        } else {
            console.log("!!!!!! this.isStandalone")

            document.getElementById('profileMenu')?.querySelector("button")?.click()

            const mailappSection: HTMLElement = document.getElementById('mainPageMailappSection') as HTMLElement
            mailappSection.style.display = 'flex'
            mailappSection.innerHTML = ''
            mailappSection.appendChild(plugin.get())

            console.log({ mailappSection })

            ;(document.getElementById('mainPageCommListSection') as HTMLElement).style.display = 'none'
        }

        plugin.show(pluginParams)
        if (composeMail || !this.isStandalone) {
            setTimeout(() => {
                let mailAppClass = "compose-mail-section"
                if (!composeMail) {
                    toggleModalBackdrop(true)
                    mailAppClass = "new-mail-modal"
                }
                let mailAppExist = document.querySelector("." + mailAppClass)?.hasChildNodes()
                if (mailAppExist) {
                    const node = getCloseButtonFromMailApp(document.getElementsByClassName(mailAppClass)[0])

                    if (node) {
                        node.addEventListener("click", function () {
                            if (!composeMail) {
                                toggleModalBackdrop(false)
                            }
                            document.dispatchEvent(new CustomEvent("closeTrccApp", {
                                detail: { project: NEW_MAIL },
                            }))
                        })
                    }
                }
                const composeMailSection = document.getElementsByClassName("compose-mail-section")[0]
                if (typeof composeMailSection !== "undefined" && this.isStandalone) {
                    if (this.state.menuType.length > 0) {
                        composeMailSection.classList.add("expand")
                    } else {
                        composeMailSection.classList.remove("expand")
                    }
                }
            }, 3000)
        }
    }

    initMailApp(additionalDetail: { composerOnly?: any; email?: any; companyName?: any }) {
        const plugin = new window.MailPlugin({
            hostUrl: this.state.hostUrl,
            businessSessionKey: this.state.sessionKey,
            getTokenUrl: "/token/mailToken",
        })
        let container = document.createElement("div")
        const composeMail = Boolean(typeof additionalDetail.composerOnly !== "undefined" && additionalDetail.composerOnly)

        if (composeMail) {
            container.className = "email-modal compose-mail-section"
        } else {
            container.className = "mail-modal mail-app-section"
        }
        //document.body.appendChild(container);
        document.getElementsByClassName("communication-center")[0].appendChild(container)
        container.appendChild(plugin.get())

        let settingObjectRelation: MailappSettingObjectRelation = {}

        const { objectRelation } = this.state

        if (objectRelation?.[0]?.id && objectRelation?.[0]?.name) {
            for (const { id, name } of objectRelation) {
                if (name && id) {
                    settingObjectRelation[name] = id
                }
            }
        }

        let pluginParams: MailappPluginParam = {
            project: this.state.projectType,
            company: "",
            destroyOnClose: true,
            businessSessionKey: this.state.sessionKey,
            settings: settingObjectRelation,
            filters: [
                {
                    label: this.state.label,
                    objectRelations: this.state.objectRelation[0].id !== undefined &&
                    this.state.objectRelation[0].name !== undefined
                        ? this.state.objectRelation
                        : [],
                    templateFilter: {
                        company: '',
                        language: this.state.language,
                    },
                },
            ],
        }
        const userId = this.state.dashboardData?.user?.id
        if (userId) {
            pluginParams.settings.userID = parseInt(userId.toString())
        }
        if (additionalDetail && additionalDetail.email) {
            pluginParams.preselectedEmail = additionalDetail.email
        }
        if (
            additionalDetail &&
            additionalDetail.companyName &&
            additionalDetail.companyName !== ""
        ) {
            pluginParams.company = additionalDetail.companyName
            // pluginParams.settings.company = additionalDetail.companyName;
            pluginParams.filters[0].templateFilter.company =
                additionalDetail.companyName
        }

        if (
            typeof additionalDetail.email === "undefined" &&
            this.state.preselectedEmail
        ) {
            pluginParams.preselectedEmail = this.state.preselectedEmail
        }
        if (typeof additionalDetail.email === "undefined" && this.state.company) {
            //if (this.state.company) {
            pluginParams.company = this.state.company
            // pluginParams.settings.company = this.state.company;
            pluginParams.filters[0].templateFilter.company = this.state.company
        }
        if (composeMail) {
            pluginParams.showComposerOnly = additionalDetail.composerOnly
        }
        if (typeof additionalDetail.email === "undefined" && this.state.company) {
            //if (this.state.company) {
            pluginParams.company = this.state.company
            // pluginParams.settings.company = this.state.company;
            pluginParams.filters[0].templateFilter.company = this.state.company
        }
        plugin.show(pluginParams)
        let mailAppClass = "compose-mail-section"
        if (!composeMail) {
            toggleModalBackdrop(true)
            mailAppClass = "mail-modal"
        }
        let mailAppExist = document?.querySelector("." + mailAppClass)?.hasChildNodes()
        if (mailAppExist) {
            const node = getCloseButtonFromMailApp(document.getElementsByClassName(mailAppClass)[0])

            if (node) {
                node.addEventListener("click", function () {
                    if (!composeMail) {
                        toggleModalBackdrop(false)
                    }
                    document.dispatchEvent(new CustomEvent("closeTrccApp", {
                        detail: { project: "mail" },
                    }))
                })
            }
        }
        const composeMailSection = document.getElementsByClassName("compose-mail-section")[0]
        if (typeof composeMailSection !== "undefined" && this.state.source === "standalone") {
            if (this.state.menuType.length > 0) {
                composeMailSection.classList.add("expand")
            } else {
                composeMailSection.classList.remove("expand")
            }
        }
    }

    initNewChatLoader = () => {
        const chatScript = document.createElement('script')
        Object.assign(chatScript, {
            src: NEW_CHAT_LOADER_URL,
            // defer: true,
            async: true,
            type: 'module',
        })
        document.body.appendChild(chatScript)
        chatScript.onload = () => {
            //this.setState({ displayNewChatApp: true });
            this.initNewChatApp()
        }
    }

    initNewChatApp = () => {
        const { dashboardData, sessionKey } = this.state
        const agentId = dashboardData?.user?.id
        const enableChatHistory = dashboardData?.user?.roles?.includes('trccPluginCanSeeNewChatHistory') || false

        if (enableChatHistory) {
            const chatButton = document.getElementById('chatdisabled')
            const alreadyExists = document.querySelector('.new-chat-button-container')

            if (chatButton && !alreadyExists) {
                const newChatButtonDiv = document.createElement('div')
                newChatButtonDiv.className = 'new-chat-button-container'
                chatButton.parentNode?.insertBefore(newChatButtonDiv, chatButton)
            }
        }

        if (!agentId || !sessionKey) {
            return
        }

        initNewChatApp({
            namespaces: enableChatHistory ? chatCommType: [CommTypes.chat],
            agentId,
            sessionId: sessionKey,
            namespaceConfig: { default: chatConfigParam },
            ...(enableChatHistory && {
                historyConfig: {
                    isEnabled: true,
                    appendChatButtonToContainer: '.new-chat-button-container',
                    initialContainerDimensions: { width: 480, height: 540 },
                    actions: ['move', 'resize'],
                },
            }),
        })
    }

    initChatApp = () => {
        const dashboard = this.state.dashboardData
        const agentId = dashboard?.user?.id

        if (!this.state.chatInit && agentId && this.state.sessionKey) {
            const container = this.isStandalone ? (() => {
                const el = createStandaloneContainer("chat", 2)
                retryAppendContainer(el, "trccApplicationOuter", { current: null })
                return el
            })(): document.getElementsByTagName("body")[0]

            initChatApp({
                agentId,
                sessionId: this.state.sessionKey,
                projectType: this.state.projectType,
                container,
                isStandalone: this.isStandalone,
            })

            this.setState({ chatInit: true } as UserState)
        }
    }

    openChatApp(commType: any, initChatTopic = false) {
        openChatApp(commType, {
            isBusiness: this.state.isBusiness,
            isStandalone: this.state.source === 'standalone',
            additionalParams: { initChatTopic },
            menuElement: document.getElementById(commType),
        })
    }

    showDetails(commType: CommTypesAndOther, additionalDetail: any = {}) {
        this.setState({ commType, isModalOpen: false } as UserState, () => {

            if (typeof window !== "undefined" && typeof window.closeBox === "function") {
                window.closeBox()
            }

            let elements: NodeListOf<HTMLElement> = document.querySelectorAll(".modal.in .close")
            if (elements.length > 0) {
                for (let i = 0; i < elements.length; i++) {
                    elements[i].click()
                }
            }
            // TODO - FIXME - what is commType here
            if (commType.includes(CommTypes.mailapp) || commType.includes(NEW_MAIL)) {
                if (!additionalDetail.composerOnly) {
                    const mainpageDisplayBlock = document.getElementsByClassName("mainpage-display-block")

                    if (mainpageDisplayBlock && mainpageDisplayBlock.length > 0 && mainpageDisplayBlock[0]) {
                        hideTrccMainPage()
                        document.dispatchEvent(
                            new CustomEvent("closeTrccApp", { detail: { project: "mainPage" } }),
                        )
                    }
                    if (!this.isStandalone) {
                        const notesModalPopup = document.getElementsByClassName("notes-modal-popup")

                        if (notesModalPopup && notesModalPopup.length > 0 && notesModalPopup[0]) {
                            notesModalPopup[0].classList.remove("notes-display-block")
                            notesModalPopup[0].classList.add("notes-display-none")
                        }

                        hideReminderModal()
                    }
                }
                if (commType.includes(NEW_MAIL)) {
                    this.closeMail(commType)

                    let element: HTMLElement = document.querySelector(".new-mail-modal") as HTMLElement
                    if (additionalDetail && additionalDetail.composerOnly) {
                        element = document.querySelector(".new-compose-mail-section") as HTMLElement
                        clearElementContent(".new-compose-mail-section")
                    }

                    const mailAppExist = element?.hasChildNodes()
                    if (mailAppExist) {
                        return false
                    } else {
                        element?.parentNode?.removeChild(element)
                        this.initNewMailApp(additionalDetail)
                    }
                } else {
                    let element = document.querySelector(".mail-modal") as HTMLElement
                    if (additionalDetail && additionalDetail.composerOnly) {
                        element = document.querySelector(".compose-mail-section") as HTMLElement
                        clearElementContent(".compose-mail-section")
                    }

                    const mailAppExist = element.hasChildNodes()
                    if (mailAppExist) {
                        return false
                    } else {
                        element.parentNode?.removeChild(element)
                        this.initMailApp(additionalDetail)
                    }
                }

                const mailappSection = document.getElementById("mainPageMailappSection")

                if (mailappSection && mailappSection.style.display === "flex") {
                    // mailappSection.style.display = 'none'
                    // mailappSection.innerHTML = ''

                    const mainPageCommListSection = document.getElementById('mainPageCommListSection')
                    if (mainPageCommListSection) {
                        mainPageCommListSection.style.display = 'flex'
                    }
                } else {
                    this.initNewMailApp(additionalDetail)
                }
            } else {
                this.closeMail(commType)

                if (chatCommType.includes(commType as CommTypes)) {
                    this.openChatApp(commType, additionalDetail?.initChatTopic || false)
                } else if (commType === CommTypes.calls || commType === CommTypes.message) {
                    initPhone(
                        this.state.isBusiness,
                        (open) => this.setState({ isModalOpen: open } as UserState),
                        commType,
                    )
                } else if (commType === CommTypes.reminder) {
                    if (sessionStorage.getItem("reminderPluginParam")) {
                        toggleReminderModal(function () {
                            if (typeof window !== "undefined" && typeof window.openReminderDayView === "function") {
                                window.openReminderDayView()
                            }
                        })
                    }
                } else if (commType === CommTypes.notes) {
                    const notesModalPopup = document.getElementsByClassName("notes-modal-popup")?.[0]

                    if (notesModalPopup && sessionStorage.getItem("notesParams")) {
                        // window.closeBox();

                        if (notesModalPopup.classList.contains("notes-display-none")) {
                            notesModalPopup.classList.remove("notes-display-none")
                            notesModalPopup.classList.add("notes-display-block")
                        } else {
                            notesModalPopup.classList.remove("notes-display-block")
                            notesModalPopup.classList.add("notes-display-none")
                        }
                    }
                } else if (commType === "mainPage") {
                    const mainPageElement = document.getElementById('mainPageCommListSection') as HTMLElement
                    if (this.isStandalone && mainPageElement?.style.display === "none") {
                        mainPageElement.style.display = 'flex';
                        // hide mailapp
                        (document.getElementById('mainPageMailappSection') as HTMLElement).style.display = 'none'
                    }
                    if (
                        document.getElementsByClassName("mainpage-modal-popup") &&
                        document.getElementsByClassName("mainpage-modal-popup").length >
                        0 &&
                        document.getElementsByClassName("mainpage-modal-popup")[0] &&
                        sessionStorage.getItem("trccMainPageParams")
                    ) {
                        // window.closeBox();
                        if (
                            document.getElementsByClassName("mainpage-modal-popup")[0].classList.contains("mainpage-display-none")
                        ) {
                            showTrccMainPage()
                        } else {
                            setTimeout(function () {
                                hideTrccMainPage()
                                document.dispatchEvent(
                                    new CustomEvent("closeTrccApp", {
                                        detail: { project: "mainPage" },
                                    }),
                                )
                            }, 200)
                        }
                    }
                } else if (commType === "new_chat") {
                    console.log('new chat this.openChatApp')
                }
            }
        })
    }

    handleClose = () => {
        this.setState(function (prevState) {
            return {
                ...prevState,
                isModalOpen: false,
            }
        })
    }

    showUnreadMessages(thread: { id: any }, open: any) {
        if (!open) {
            this.setState(function (prevState) {
                return {
                    ...prevState,
                    messageDataByThread: [],
                    threadMessageIdData: {},
                }
            })
            getMessageData(thread.id).then(function (res) {
                return res
            }).then((response) => {
                this.setState({ messageDataByThread: response.data } as UserState)
            })
        }
    }

    getByThreadMessageId(threadMessageId: string) {
        getByThreadMessageId(threadMessageId).then(function (res) {
            return res
        }).then((response) => {
            this.setState({ threadMessageIdData: response.data } as UserState)
        })
    }

    // closeNewMail() {
    //     toggleModalBackdrop(false)
    //
    //     if (document.querySelector(".new-mail-modal")?.hasChildNodes()) {
    //         this.state.mailAppPlugin?.destroy()
    //         this.callSetMenuType(NEW_MAIL as CommTypes, 'close')
    //     }
    // }

    closeMail(commType?: string) {
        if (!this.isStandalone) {
            if (!commType || (commType && commType !== "reminder")) {
                hideReminderModal("from closeMail")
            }

            if (!commType || (commType && commType !== "notes")) {
                setTimeout(function () {
                    hideElementByClass("notes-modal-popup", "notes-display-block")
                    showElementByClass("notes-modal-popup", "notes-display-none")
                }, 200)
            }

            if (!commType || (commType && commType !== "mainPage")) {
                const mainpageDisplayBlock = document.getElementsByClassName("mainpage-display-block")
                if (mainpageDisplayBlock && mainpageDisplayBlock.length > 0) {
                    setTimeout(function () {
                        hideTrccMainPage()
                        document.dispatchEvent(
                            new CustomEvent("closeTrccApp", {
                                detail: { project: "mainPage" },
                            }),
                        )
                    }, 200)
                }
            }
        }
        toggleModalBackdrop(false)
        if (document.querySelector('.mail-modal')?.hasChildNodes()) {
            (document.querySelector('.mail-modal') as HTMLElement).innerHTML = ''
            this.callSetMenuType(CommTypes.mailapp)
        }

        // if (document.querySelector(".new-mail-modal.mail-app-section") &&
        //   document.querySelector(".new-mail-modal.mail-app-section").hasChildNodes()) {
        //   this.state.mailAppPlugin.destroy();
        //   const node = document.getElementsByClassName("new-mail-modal mail-app-section")[0];
        //   node.parentNode.removeChild(node);
        //   this.callSetMenuType("mail", 'close');
        // }
    }

    notificationEvent = () => {
        console.log('msnt')
        const event = new Event('msnt_custom_history_open')
        document.dispatchEvent(event)
    }

    manageLastTrccApplicationSection = (menuType: CommTypes[], type: any, lastClose: string) => {
        console.log('manageLastTrccApplicationSection')
        console.log(menuType, type, lastClose)
        const lastElem = document.querySelectorAll('[data-commtype="' + lastClose + '"]')[0]
        if (typeof lastElem !== 'undefined' && lastElem !== null) {
            if (lastClose === 'notes') {
                hideElementByClass("notes-modal-popup", "notes-display-block")
                showElementByClass("notes-modal-popup", "notes-display-none")
            } else if (lastClose === 'reminder') {

                hideReminderModal("from manageLastTrccApplicationSection")

            } else if (lastClose === 'notification') {
                this.notificationEvent()
            }
            if (!['notes', 'reminder'].includes(lastClose)) {
                lastElem.classList.add('hide')
            }
            lastElem.classList.remove('active-3')
        }
    }

    manageTrccApplicationSection = (menuType: CommTypes[]) => {
        hideAllStandalone()
        //TODO: optimise with new one
        if (this.props.isMobile) {

            if (!menuType.includes(CommTypes.notes)) {
                const notesElement = document.querySelectorAll('[data-commtype="notes"]')

                if (typeof notesElement[0] !== 'undefined') {
                    notesElement[0].classList.remove('notes-display-block')
                    notesElement[0].classList.add('notes-display-none')
                }
            }

            if (!menuType.includes(CommTypes.reminder)) {

                // TODO - hide reminder

                const reminderElement = document.querySelectorAll('[data-commtype="reminder"]')

                if (typeof reminderElement[0] !== 'undefined') {
                    reminderElement[0].classList.add('rmnd-display-none')
                    reminderElement[0].classList.remove('rmnd-display-block')
                }
            }
        }

        Array.from(document.getElementsByClassName('trccApplicationMain')).forEach(function (element) {
            if (typeof element !== 'undefined' && element !== null) {
                element.classList.remove(
                    // 'position-1',
                    // 'position-2',
                    // 'position-3',
                    'active-1',
                    'active-2',
                    'active-3',
                )
            }
        })

        menuType.forEach((type: CommTypes) => {
            const commElement = document.querySelectorAll(`[data-commtype="${chatCommType.includes(type) ? "chat": type}"]`)[0]

            if (typeof commElement !== "undefined") {
                commElement.classList.remove("hide")
            }

            let activeElement = document.querySelectorAll(`[data-commtype="${['chat', 'whatsapp', 'facebook'].includes(type) ? 'chat': type}"]`)[0]

            if (typeof activeElement !== "undefined") {
                activeElement.classList.add('active-' + menuType.length)
                // const length = menuType.includes('mail') ? menuType.length - 1 : menuType.length;
                // activeElement.classList.add("active-" + length);
            }
            //TODO: will optimize after verifying the scenarios
            // const notesElem = document.querySelectorAll('[data-commtype="notes"]')[0];
            // const reminderElem = document.querySelectorAll('[data-commtype="reminder"]')[0];
            // const notificationElem = document.querySelectorAll('[data-commtype="notification"]')[0];
            // // if( typeof notesElem != 'undefined' && notesElem != null ){
            //   notesElem.classList.remove('position-4','position-5','position-6');
            // }
            // if( typeof reminderElem != 'undefined' && reminderElem != null ){
            //   reminderElem.classList.remove('position-4','position-5','position-6');
            // }
            // if( typeof notificationElem != 'undefined' && notificationElem != null ){
            //   notificationElem.classList.remove('position-4','position-5','position-6');
            // }
            // if( ['notes','reminder', 'notification'].includes(type) ){
            //   console.log( 'position-' + (3+ index + 1) );
            //   if (typeof activeElement != 'undefined' && activeElement != null) {
            //   activeElement.classList.add(
            //     'position-' + (3+ index + 1),
            //     'active-' + menuType.length,
            //   );
            // }
            // }
            // if (typeof activeElement != 'undefined' && activeElement != null) {
            //   activeElement.classList.add(
            //     'position-' + (index + 1),
            //     'active-' + menuType.length,
            //   );
            // }
        })

        const composeMailSection = document.getElementsByClassName('compose-mail-section')[0]
        const trccApplicationOuter = document.getElementsByClassName('trccApplicationOuter')[0]

        if ((menuType).length > 1 || ((menuType).length === 1 && ![CommTypes.mailapp, NEW_MAIL].includes(menuType[0]))) {
            if (window.trccMenuApplicationOnToggle) {
                window.trccMenuApplicationOnToggle(true)
            }
            if (typeof composeMailSection !== 'undefined') {
                composeMailSection.classList.add('expand')
            }
            trccApplicationOuter.classList.remove('hide')
        } else {
            if (window.trccMenuApplicationOnToggle) {
                window.trccMenuApplicationOnToggle(false)
            }
            if (typeof composeMailSection !== "undefined") {
                composeMailSection.classList.remove('expand')
            }
            trccApplicationOuter.classList.add('hide')
        }
    }

    callSetNewChatMenuType = (type: string) => {
        this.setState(function (prevState) {
            return {
                newChatMenuType: prevState.newChatMenuType === type ? "": type,
            } as UserState
        })
    }

    //code-optimisation: some static code to check the scenario only, will remove with functionality implementation
    callSetMenuType = (type: CommTypes, action = "") => {
        let { menuType } = this.state

        // const isMail = menuType.includes('mail') || (!menuType.includes('mail') && type == 'mail') ? true : false;
        // if (this.state.source === "standalone" && !isMobile) {
        //   if (
        //     type !== "mail" &&
        //     ((isMail && menuType.length === 4) || (!isMail && menuType.length === 3)) &&
        //     !menuType.includes(type) &&
        //     !(
        //       this.chatCommType.includes(type) &&
        //       this.chatCommType.some((r) => menuType.includes(r))
        //     )
        //   ) {
        //   }

        if (this.state.source === "standalone" && !this.props.isMobile) {
            if (type !== CommTypes.mailapp
                && menuType.length === 3
                && !menuType.includes(type)
                && !(chatCommType.includes(type)
                    && chatCommType.some((r: CommTypes) => menuType.includes(r)))
            ) {

                //console.log(menuType);
                //const lastClose = menuType.pop();
                // this.manageLastTrccApplicationSection(menuType, type);
                //console.log(menuType);
            }
            if (action === "close" && !menuType.includes(type)) {
                //skip
            } else if ((!action || action === 'close') && menuType.includes(type)) {
                menuType.splice(menuType.indexOf(type), 1)
            } else {
                if (
                    chatCommType.includes(type) &&
                    chatCommType.some((r: CommTypes) => menuType.includes(r))
                ) {
                    const lastElement = menuType.filter(function (element) {
                        return chatCommType.includes(element)
                    })
                    const chatIndex = menuType.indexOf(lastElement[0])
                    menuType[chatIndex] = type
                } else {
                    if (menuType.length >= 3) { //if ((isMail && menuType.length >= 4) || (!isMail && menuType.length >= 3)) {
                        const lastSet = [CommTypes.notes, CommTypes.reminder, CommTypes.notification]
                        if (
                            lastSet.includes(type) &&
                            lastSet.some((r) => menuType.includes(r))
                        ) {
                            // Find the last occurrence of the repeated value from lastSet
                            const lastIndex = menuType.reduce((acc, val, index) => {
                                if (lastSet.includes(val)) {
                                    acc = index
                                }
                                return acc
                            }, -1)

                            // Replace the last occurrence with currentapp
                            if (lastIndex !== -1) {
                                console.log("lastElement", menuType[lastIndex])
                                this.manageLastTrccApplicationSection(
                                    menuType,
                                    type,
                                    menuType[lastIndex],
                                )
                                menuType[lastIndex] = type
                            }
                        } else if (type !== 'mail' && !menuType.includes(type) && !(chatCommType.includes(type) && chatCommType.some((r) => menuType.includes(r)))) {
                            console.log('manage last close chat-whatsapp-facebook')
                            const lastSet = [CommTypes.notes, CommTypes.reminder, CommTypes.notification]

                            // } else if (
                            //   (type !== "mail" || type !== "new_mail") &&
                            //   !menuType.includes(type) &&
                            //   !(
                            //     this.chatCommType.includes(type) &&
                            //     this.chatCommType.some((r) => menuType.includes(r))
                            //   )
                            // ) {
                            //   const lastSet = ["notes", "reminder", "notification"];
                            const lastIndex = menuType.reduce(function (acc, val, index) {
                                if (lastSet.includes(val)) {
                                    acc = index
                                }
                                return acc
                            }, -1)

                            // Replace the last occurrence with currentapp
                            if (lastIndex !== -1) {
                                this.manageLastTrccApplicationSection(
                                    menuType,
                                    type,
                                    menuType[lastIndex],
                                )
                                menuType[lastIndex] = type
                            }
                        }
                    } else {
                        menuType.push(type)
                    }
                }
            }
            this.setState({ menuType: menuType } as UserState)
        } else {
            if (action === "close") {
                if (this.state.menuType.includes(type)) {
                    this.setState({ menuType: [] } as UserState, () => {
                        this.dynamicMenu()
                    })
                }
            } else if (this.state.menuType.includes(type)) {
                this.setState({ menuType: [] } as UserState, () => {
                    this.dynamicMenu()
                })
            } else {
                this.setState({ menuType: [type] } as UserState, () => {
                    this.dynamicMenu()
                })
            }
        }
    }

    dynamicMenu = () => {
        if (this.props.isMobile) {
            let commTypesArray = this.state.defaultCommTypesStaticArray
            if (commTypesArray.indexOf(this.state.menuType[0]) >= 5) {
                commTypesArray = commTypesArray.filter((item) => item !== this.state.menuType[0])
                commTypesArray.splice(1, 0, this.state.menuType[0])
            }
            this.setState({ commTypesStaticArray: commTypesArray } as UserState)
        }
    }

    getView() {
        let globalParams: { style: CSSProperties, project: string } = { style: {}, project: "" }

        try {
            if (sessionStorage.getItem(PLUGIN_PARAMS_STORE_KEY)) {
                globalParams = JSON.parse(sessionStorage.getItem(PLUGIN_PARAMS_STORE_KEY) || "")
            }
        } catch (e) {
            console.log(e)
        }

        return (
            <>
                <SideBarContext.Provider
                    value={{
                        showDetails: this.showDetails,
                        threadsGroupCountResponse: this.state.threadsGroupCountResponse,
                        settings: this.props.settings,
                        commTypes: this.state.commTypes,
                        objectRelation: this.state.objectRelation,
                        label: globalParams ? globalParams.project: '',
                        isObjectRelation: this.state.isObjectRelation,
                        highlight: this.state.highlight,
                        style: globalParams.style || {},
                        disabledMailIcon: this.state.disabledMailIcon,
                        threadsGroupCount: this.props.threadsGroupCount,
                        isFromBusiness: this.state.isFromBusiness,
                        commTypesStaticArray: this.state.commTypesStaticArray,
                        unreadChatCount: this.state.unreadChatCount,
                        unreadFacebookCount: this.state.unreadFacebookCount,
                        unreadWhatsappCount: this.state.unreadWhatsappCount,
                        unreadNotificationCount: this.state.unreadNotificationCount,
                        displayTrccMainPage: this.state.displayTrccMainPage,
                        displayMsntHistory: this.state.displayMsntHistory,
                        displayNewMailApp: this.state.displayNewMailApp,
                        callSetMenuType: this.callSetMenuType,
                        menuType: this.state.menuType,
                        disableTitle: commTypeDisableTitle[!this.state.isObjectRelation ? "withinObj": "withoutObj"],
                        isStandalone: this.state.source === STANDALONE,
                        setViewMore: this.setViewMore,
                        viewMore: this.state.viewMore,
                        isMobile: this.props.isMobile,
                        onMenuMinimize: this.onMenuMinimize,
                        isMenuMinimize: this.state.isMenuMinimize,
                        notificationEvent: this.notificationEvent,
                        openChatApp: this.openChatApp,
                        chatCommType: chatCommType,
                        displayNewChatApp: this.state.displayNewChatApp,
                        callSetNewChatMenuType: this.callSetNewChatMenuType,
                        newChatMenuType: this.state.newChatMenuType,
                    }}
                >
                    <SideBar />
                </SideBarContext.Provider>
                <Modal
                    open={this.state.isModalOpen}
                    aria-labelledby="simple-modal-title"
                    aria-describedby="simple-modal-description"
                    closeAfterTransition
                    onClose={this.handleClose}
                    BackdropComponent={Backdrop}
                    BackdropProps={{
                        timeout: 500,
                    }}
                >
                    <div className="chat-modal">{this.state.commType}</div>
                </Modal>
                <div className="new-mail-modal"></div>
                <div className="mail-modal"></div>
                <div className="compose-mail-section"></div>
                <div className="modal-backdrop fade" onClick={() => this.closeMail("")}></div>
            </>
        )
    }

    //
    // REACT METHODS --- --- --- --- --- --- --- --- --- --- --- --- --- --- --- --- --- --- --- --- --- --- --- --- ---
    //

    componentDidUpdate(prevProps: UserProps, prevState: UserState) {
        if (this.isStandalone) {
            this.manageTrccApplicationSection(this.state.menuType)
        }
        if (!this.state.chatInit) {
            this.initChatApp()
        }
        if (!this.state.initSoftphone) {
            initSoftphoneApp({
                isStandalone: this.isStandalone,
                sessionKey: this.state.sessionKey,
                softphoneInitData: this.state.softphoneInitData,
            })
            this.setState({ initSoftphone: true } as UserState)
        }
        if (prevProps.threadMessageIdData !== this.props.threadMessageIdData) {
            this.setState({ threadMessageIdData: this.props.threadMessageIdData } as UserState)
        }
        if (prevProps.mailBoxData !== this.props.mailBoxData) {
            const { mailBoxData, listLoader, messageDataByThread } = this.props
            this.setState({ messageDataByThread: messageDataByThread } as UserState)
            if (
                mailBoxData &&
                mailBoxData.threadsIndex &&
                mailBoxData.threadsIndex.threads &&
                mailBoxData.threadsIndex.threads.length > 0
            ) {
                this.setState({
                    threads: [
                        ...new Set(prevState.threads.concat(Object.values(mailBoxData.threadsIndex.threads))),
                    ],
                    listLoader,
                    threadsGroupCountResponse: mailBoxData.threadsGroupCountResponse,
                } as UserState)
            } else {
                this.setState({ scrolling: false, listLoader: false } as UserState)
            }
        }
        if (prevProps.messageDataByThread !== this.props.messageDataByThread) {
            this.setState({ messageDataByThread: this.props.messageDataByThread } as UserState)
        }

        // console.log({ dashboardData: this.props.dashboardData })

        if (prevProps.dashboardData !== this.props.dashboardData) {
            this.setState({ dashboardData: this.props.dashboardData } as UserState, () => {
                let dashboard = this.state.dashboardData
                if ((dashboard && dashboard.sessionKey) || dashboard?.session) {
                    let data = {
                        sessionKey: dashboard.sessionKey || dashboard.session,
                        id: dashboard.user?.id,
                        name: dashboard.user?.name,
                        displayName: dashboard.user?.displayName,
                        availableCompanies: dashboard.user?.availableCompanies,
                        roles: dashboard.user?.roles,
                    }
                    localStorage.setItem(AUTH_DATA, JSON.stringify(data))

                    //TODO: will remove the user.id condition
                    //TODO: temp will revert
                    if (
                        ((dashboard.user?.id && [113287, 2911, 3959].includes(dashboard.user?.id))
                            || (dashboard.user?.roles && dashboard.user?.roles.length && dashboard.user?.roles.indexOf(roles.trccShowMainPage) > -1))
                        && this.isStandalone
                    ) {
                        console.log("user id", dashboard.user?.id)
                        this.setState({ displayTrccMainPage: true } as UserState)
                        loadTrccMainPage()
                    }
                }

                if (
                    (dashboard?.user?.id && [3959, 113287, 107765].includes(dashboard.user.id)) ||
                    (dashboard?.user?.roles?.includes(roles.trccShowNewMailApp))
                ) {
                    // console.log("^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^", NEW_BUNDLE_URL)
                    let newMailScript = document.createElement('script')
                    // newMailScript.src = NEW_BUNDLE_URL
                    /* TODO: REMOVE ME ---> */
                    newMailScript.src = "https://mailapp-client.dev-travel.com/dist-plugin/mail-app-plugin.js"
                    newMailScript.defer = true
                    newMailScript.type = "module"
                    document.head.appendChild(newMailScript)
                    newMailScript.onload = () => {
                        window.dispatchEvent(new CustomEvent(EVENT_TRCC_PLUGIN_LOADED, { detail: { commType: NEW_MAIL } }))

                        this.setState({ displayNewMailApp: true } as UserState)

                        document.getElementById("new_maildisabled")?.classList.remove("trccHideComponent")

                    }
                } else {
                    console.log("NEW MAIL APP", NEW_BUNDLE_URL)
                }

                //TODO: '113287' for temporary use, will remove
                if (
                    (dashboard?.user?.id && [113287, 105247].includes(dashboard.user.id)) ||
                    (dashboard?.user?.roles?.includes(roles.newChatEnabled))
                ) {
                    this.initNewChatLoader()
                }
                if (dashboard && (dashboard.sessionKey || dashboard.session)) {
                    // initNotification({
                    //     agentId: dashboard.user?.id,
                    //     sessionId: this.state.sessionKey,
                    //     projectType: this.state.projectType || '',
                    //     isStandalone: this.isStandalone,
                    // })
                }
                if (
                    !(
                        this.state.objectRelation[0].id !== undefined &&
                        this.state.objectRelation[0].name !== undefined
                    ) &&
                    this.state.dashboardData &&
                    this.state.dashboardData.user &&
                    this.state.dashboardData.user.companySettings &&
                    typeof this.state.dashboardData.user.companySettings === "object" &&
                    this.state.preselectedEmail === ""
                ) {
                    const companySettings = this.state.dashboardData?.user?.companySettings
                    const selectedCompany = this.state.company

                    if (
                        companySettings &&
                        typeof companySettings[selectedCompany] !== 'undefined'
                    ) {
                        const selectedCompanyData = companySettings[selectedCompany]
                        const email = selectedCompanyData.email

                        if (typeof email === 'object' && email?.uid) {
                            this.getEmailByUid(email.uid)
                        } else {
                            for (const [, companyData] of Object.entries(companySettings)) {
                                if (
                                    companyData &&
                                    typeof companyData.defaultEmail !== 'undefined' &&
                                    typeof companyData.email !== 'undefined'
                                ) {
                                    const emailObj = companyData.email
                                    if (typeof emailObj === 'object' && emailObj?.uid) {
                                        this.getEmailByUid(emailObj.uid)
                                    }
                                }
                            }
                        }
                    }
                }
            })
        }

        if (prevProps.settings !== this.props.settings) {
            const settings = this.props.settings ? this.props.settings: []
            localStorage.setItem('settings', JSON.stringify(settings))
            if (
                settings.communicationTypes &&
                Object.keys(settings.communicationTypes).length > 0
            ) {
                const newState = { ...this.state }
                Object.keys(settings.communicationTypes).forEach((key) => {
                    const type = settings.communicationTypes[key]
                    newState.sourceList.push({ id: type, name: type })
                })
                this.setState(newState)
            }
        }
        let commCount = this.state.commCounts
        let commCounts = this.state.commHighlightCount
        if (
            prevProps.gmailCount !== this.props.gmailCount &&
            commCount.mail &&
            commCount.mail.to < 1 &&
            commCount.mail.from < 1
        ) {
            if (
                typeof this.props.gmailCount.data !== 'undefined' &&
                typeof this.props.gmailCount.data.mailCount !== 'undefined' &&
                this.props.gmailCount.data.mailCount.toCount &&
                this.props.gmailCount.data.mailCount.fromCount
            ) {
                commCount['mail'] = {
                    to: this.props.gmailCount.data.mailCount.toCount,
                    from: this.props.gmailCount.data.mailCount.fromCount,
                }
                this.setState({ commCounts: commCount } as UserState)
                commCounts += 1
            }
            if (commCounts > 1) {
                calculateAnswerRatio(this.state, (partial) => this.setState(partial as UserState))
            }
        }
        if (
            prevProps.gmailCount === this.props.gmailCount &&
            prevProps.gmailCountError !== this.props.gmailCountError &&
            commCounts > 1
        ) {
            calculateAnswerRatio(this.state, (partial) => this.setState(partial as UserState))
        }
        if (prevProps.emailByUid !== this.props.emailByUid) {
            if (this.props.emailByUid.email) {
                this.setState({
                    preselectedEmail: this.props.emailByUid.email,
                    disabledMailIcon: false,
                } as UserState)
            }
            if (this.props.emailByUid.location) {
                getEmailByUrl(this.props.emailByUid.location).then(function (res) {
                    return res
                }).then((response) => {
                    this.setState({ emailByUrl: response.data } as UserState)
                })
            }
        }
        if (prevProps.emailByUrl !== this.props.emailByUrl) {
            if (
                this.props.emailByUrl.result !== '' &&
                this.props.emailByUrl.result.length > 0 &&
                typeof this.props.emailByUrl.result[0].name !== 'undefined'
            ) {
                this.setState({
                    preselectedEmail: this.props.emailByUrl.result[0]['name'],
                    disabledMailIcon: false,
                } as UserState)
            }
        }
        if (
            (prevProps.emailByUid === this.props.emailByUid &&
                prevProps.emailByUidError !== this.props.emailByUidError) ||
            (prevProps.emailByUrl === this.props.emailByUrl &&
                prevProps.emailByUrlError !== this.props.emailByUrlError)
        ) {
            this.setState({ disabledMailIcon: false } as UserState)
        }
    }

    componentWillUnmount() {
        removeGlobalListeners(this)
    }

    componentDidMount() {
        if (
            !(
                window.location.hostname.includes(STAGE_ENTRY_POINT) ||
                window.location.hostname.includes(LOCAL_DEV_TRAVEL_URL)
            )
        ) {
            this.setState({ isBusiness: true } as UserState)
        }
        if (this.state.sessionKey) {
            this.createChildSession()
        }
        this.setState({ hostUrl: MAIL_URL } as UserState)

        // console.log("componentDidMount")

        this.timer = setInterval(() => {
            this.updateSideBar()
        }, 500)

        addGlobalListeners(this)

        window.trccNotificationEvent = (params: any) => {
            const {
                commTypes,
                // trccPluginLoaded,
                dashboardData, source, sessionKey,
            } = this.state
            if (source !== STANDALONE) {
                return
            }
            console.log("TRCC Notification Event:", params)
            let response: any[] = []
            Object.entries(params).forEach(([key, value]) => {
                const scriptLoadCommType = emcProjectMapping[key]
                // const isScriptLoaded = trccPluginLoaded.includes(scriptLoadCommType)
                const hasAccess = commTypes.includes(scriptLoadCommType as CommTypes)
                const detail = { commType: scriptLoadCommType, payload: value }

                if (hasAccess || (key === emcProject.MSNT)) {
                    switch (key) {
                        case emcProject.CMS_CHAT:
                        case emcProject.LMS_CHAT:
                        case emcProject.CMS_WHATSAPP:
                        case emcProject.FBS:
                            loadChatPlugin(this.state, scriptLoadCommType, { [key]: value })
                            break

                        case emcProject.RMND:
                            initNotificationApp({
                                commType: scriptLoadCommType,
                                source,
                                onFail: () => this.handleNotificationEvent({ detail }),
                            })
                            break

                        case emcProject.MSNT:
                            if (value && Array.isArray(value) && value.length > 0) {
                                const msnt = Object.values(value[0])
                                const success = handleMSNTNotification(dashboardData, sessionKey, msnt, readNotification)
                                if (!success) {
                                    fallbackMSNTNotification(msnt)
                                }
                            }
                            break

                        default:
                            console.log("this function is not yet implemented for this " + scriptLoadCommType)
                            break
                    }
                } else {
                    response.push(scriptLoadCommType)
                }
            })
            return (response.length > 0) ? { commTypes: response }: null
        }

        //wrapper function provided to open communication application, *using existing implementation.
        window.openTrccApp = (params, action = '') => {
            const { commTypes, trccPluginLoaded, menuType, source } = this.state
            if (params.project) {
                const hasAccess = commTypes.includes(params.project)
                let scriptLoadCommType = params.project

                if (params.project === CommTypes.whatsapp || params.project === CommTypes.facebook) {
                    scriptLoadCommType = CommTypes.chat
                }

                const isScriptLoaded = trccPluginLoaded.includes(scriptLoadCommType)

                if (hasAccess && isScriptLoaded) {
                    switch (params.project) {
                        case CommTypes.mailapp:
                            this.showDetails(params.project, {
                                email: params.ref,
                                companyName: params.companyName ? params.companyName: '',
                                composerOnly: params.composerOnly ? params.composerOnly: false,
                                source: source === STANDALONE ? TRCC_STANDALONE: '',
                            })
                            break
                        case NEW_MAIL:
                            this.showDetails(params.project, {
                                email: params.ref,
                                companyName: params.companyName ? params.companyName: "",
                                source: source === STANDALONE ? TRCC_STANDALONE: '',
                            })
                            break
                        case CommTypes.reminder:
                            if (params.ref && params.ref !== '') {
                                document.dispatchEvent(
                                    new CustomEvent(CUSTOM_PAYLOAD_EVENT, {
                                        detail: JSON.stringify({
                                            reminder_id: params.ref ? params.ref: '',
                                        }),
                                    }),
                                )
                                hideTrccMainPage()
                            } else if (!menuType.includes(params.project)) {
                                this.callSetMenuType(params.project)
                            }
                            break
                        case CommTypes.softphone:
                            this.showDetails(params.project)
                            if (params.ref && params.ref !== '') {
                                this.callSetMenuType(params.project)
                                window.VoipWebRTC.makeCall({ uid: params.ref })
                            } else {
                                document.getElementById(CommTypes.softphone)?.click()
                            }
                            break
                        case CommTypes.chat:
                        case CommTypes.whatsapp:
                        case CommTypes.facebook:
                            this.callSetMenuType(params.project, action)
                            this.showDetails(params.project, params.additionalDetail)
                            break
                    }
                }
                return { access: hasAccess, scriptLoaded: isScriptLoaded }
            }
        }
    }

    render() {
        return this.getView()
    }
}

function UserWithMediaQuery(props: ReduxProps) {
    const isMobile = useMediaQuery("(max-width:480px)")

    // console.log({ props })

    // return (
    //     <UserNewAndImproved
    //         {...props}
    //         // error={props.error ?? ""}
    //         isMobile={isMobile}
    //     />
    // )

    return (
        <User {...props} error={props.error ?? ""} isMobile={isMobile} />
    )

    // const [state, dispatch] = useUserReducer()
    //
    // return (
    //     <UserFC {...props} isMobile={isMobile} userState={state} userDispatch={dispatch} />
    // )
}

export default connector(UserWithMediaQuery)
// export default UserWithMediaQuery
