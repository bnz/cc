import { Thread } from "./Thread/typedefs"
import { CommTypes } from "../../constants"
import { CommTypesAndOther } from "./Thread/SideBar/typedefs"

export type CommCount = {
    to: number
    from: number
}

export type CommCounts = {
    [key: string]: CommCount | undefined
}

export type Highlight = {
    [key: string]: number
}

export type ThreadsGroupCountResponse = {
    count: number
    groupCount: number
}

export type ObjectRelation = {
    id?: string
    name?: string
}

export type MailAppPluginInterface = {
    get(): HTMLElement
    show(params: any): void
}

export type NewMailAppPluginInterface = MailAppPluginInterface & {
    destroy(): void
}

export type UserState = {
    oldKey: string
    displayNewChatApp: boolean
    newChatMenuType: CommTypesAndOther
    displayNewMailApp: boolean
    newChatInit: boolean
    isLoading: boolean
    mailAppPlugin?: NewMailAppPluginInterface
    showMailContainer: boolean
    isModalOpen: boolean
    offset: number
    limit: number
    commType: string
    sourceList: { id: string; name: string, checked?: boolean }[]
    threads: Thread[]
    threadsGroupCountResponse: ThreadsGroupCountResponse
    gmailCount: any
    gmailCountError: any
    getMessageDataSuccess: any[]
    threadMessageIdData: any
    messageDataByThread: any[]
    scrolling: boolean
    data: any
    dashboardData?: {
        sessionKey?: string
        session?: string
        user?: {
            id: number
            name: string
            displayName: string
            availableCompanies: string[]
            roles: string[]
            companySettings: {
                [companyName: string]: {
                    uid: string
                    defaultEmail?: string
                    email?: { uid: string } | string
                }
            }
        }
    }
    sessionKey: string
    company: string
    language: string
    label: string
    objectRelation: ObjectRelation[]
    projectType: string
    commTypesStaticArray: CommTypesAndOther[]
    defaultCommTypesStaticArray: CommTypesAndOther[]
    commTypes: CommTypes[]
    bundleUrl: string
    style: object
    isObjectRelation: boolean
    isFromBusiness: boolean
    isBusiness: boolean
    hostUrl: string
    commCounts: CommCounts
    highlight: Highlight
    commHighlightCount: number
    email: any[]
    phone: any[]
    preselectedEmail: string
    emailByUid: any
    emailByUidError: any
    emailByUrl: any
    emailByUrlError: any
    disabledMailIcon: boolean
    chatInit: boolean
    checkPercentage: boolean
    unreadChatCount: number
    unreadWhatsappCount: number
    unreadFacebookCount: number
    unreadNotificationCount: number
    softphoneInitData: any
    initSoftphone: boolean
    displayTrccMainPage: boolean
    displayMsntHistory: boolean
    menuType: CommTypes[]
    source: string
    trccPluginLoaded: string[]
    viewMore: boolean
    isMenuMinimize: boolean
    listLoader: boolean
}

export type ThreadsIndex = {
    threads: any[]
}

export type MailBoxData = {
    threadsGroupCountResponse: ThreadsGroupCountResponse
    threadsIndex: ThreadsIndex
}

export type MessageDataByThread = {
    threadMessageId: string
    html: string
    participants: { name: string; type: string }[]
    subject: string
}

export type ThreadMessageIdData = {}

export type GmailCount = {
    data: {
        mailCount: {
            toCount: number
            fromCount: number
        }
    }
}

export type GmailCountParam = {
    id: string
    name: string
    email: any[]
}

export type DashboardData = {
    sessionKey?: string
    session?: string
    user?: {
        id: number
        name: string
        displayName: string
        availableCompanies: string[]
        roles: string[]
        companySettings: {
            [companyName: string]: {
                uid: string
                defaultEmail?: string
                email?: { uid: string } | string
            }
        }
    }
}

export type StateProps = {
    pending: boolean
    error: string | null
    mailBoxData: MailBoxData
    messageDataByThread: MessageDataByThread[]
    threadMessageIdData: ThreadMessageIdData
    settings: any
    dashboardData: DashboardData
    gmailCount: GmailCount
    gmailCountError: any
    emailByUid: any
    emailByUidError: any
    emailByUrl: any
    emailByUrlError: any
    threadsGroupCount: any
}

export type initMail = {
    [x: string]: any
    composerOnly: any
    email?: any
    companyName?: any
}

export type UserProps = StateProps & {
    isMobile: boolean
    GetAvailableMailBoxes(params: any, type: string): void
    GetMessageData(id: string): void
    GetByThreadMessageId(threadMessageId: string): void
    GetSettings(params: any, url?: string): void
    CreateChildSession(params: any): void
    GetGmailCount(params: GmailCountParam): void
    GetEmailByUid(emailUid: string): void
    GetEmailByUrl(url: string): void
    GetThreadsCount(params: any): void
    ReadNotification: (args: { userId?: number; sessionKey?: string; id?: string }) => void
    settings: any
    listLoader: boolean
    error: string | null
}

export type MailappSettingObjectRelation = {
    userID?: number
    [key: string]: string | number | undefined
}

export type MailappPluginParam = {
    project: string,
    company: string,
    destroyOnClose: boolean,
    businessSessionKey: string,
    settings: MailappSettingObjectRelation,
    showCloseIcon?: boolean,
    filters: [
        {
            label: string,
            objectRelations: ObjectRelation[],
            templateFilter: {
                language: string,
                company?: string
            },
        },
    ],
    preselectedEmail?: string
    showComposerOnly?: boolean
}

type MinMaxSize = {
    width: number
    height: number
}

export type ChatParamConfig = {
    actions: string[],
    minSize: MinMaxSize,
    maxSize: MinMaxSize,
    detachedTopicContainerPosition: {
        right: number
        bottom: number
    }
}

export type NewChatConfig = {
    historyConfig?: {
        isEnabled: boolean
        appendChatButtonToContainer: string
        initialContainerDimensions: {
            width: number
            height: number
        }
        actions: string[]
    } | undefined
    namespaces: string[]
    agentId: number | null
    sessionId: string
    namespaceConfig: {
        default: ChatParamConfig
    }
}

export type UserReducerState = {
    pending: boolean
    error: string | null
    mailBoxData: MailBoxData
    messageDataByThread: MessageDataByThread[]
    threadMessageIdData: ThreadMessageIdData
    settingsData: any
    dashboardData: any
    gmailCount: any
    gmailCountError: any
    emailByUid: any
    emailByUidError: any
    emailByUrl: any
    emailByUrlError: any
    threadsGroupCount: any
    listLoader: boolean
}
