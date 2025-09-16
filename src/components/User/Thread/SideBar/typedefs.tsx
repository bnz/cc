import {
    faBell,
    faCalendarAlt,
    faClipboardList,
    faCommentDots,
    faEnvelope,
    faHeadphones,
    faLayerGroup,
    faPhoneAlt,
    faSms,
    IconDefinition,
} from "@fortawesome/free-solid-svg-icons"
import { faFacebookMessenger, faWhatsapp } from "@fortawesome/free-brands-svg-icons"
import { ObjectRelation } from "../../UserInterface"
import { CSSProperties, MouseEvent } from "react"
import { CommTypes, NEW_CHAT, NEW_MAIL } from "../../../../constants";

export type BadgeContentProps = {
    count: number
    countType: 0 | 1
    type: string // TODO
}

/* Menu icons for communication types */
export const iconClassLists: { [key: string]: IconDefinition } = {
    mainPage: faLayerGroup,
    softphone: faHeadphones,
    calls: faPhoneAlt,
    mail: faEnvelope,
    new_mail: faEnvelope, // REMOVE ME
    message: faSms,
    whatsapp: faWhatsapp,
    reminder: faCalendarAlt,
    facebook: faFacebookMessenger,
    chat: faCommentDots,
    notes: faClipboardList,
    notification: faBell,
}

export const SEPERATOR = "seperator"

export type CommTypesAndOther =
    | `${CommTypes}`
    | typeof SEPERATOR
    | typeof NEW_CHAT
    | typeof NEW_MAIL
    | "closeAll"
    | "mainPage"

export type SideBarProps = {
    showDetails: (commType: CommTypesAndOther, additionalDetail?: any) => void
    threadsGroupCountResponse: {
        count: number
        groupCount: number
    }
    settings: any
    commTypes: CommTypes[]
    objectRelation: ObjectRelation[]
    label: string
    isObjectRelation: boolean
    highlight: Record<string, number>
    style: CSSProperties
    disabledMailIcon: boolean
    threadsGroupCount: {
        readCount: number
        unreadCount: number
    }
    isFromBusiness: boolean
    commTypesStaticArray: CommTypesAndOther[]
    unreadChatCount: number
    unreadFacebookCount: number
    unreadWhatsappCount: number
    unreadNotificationCount: number
    displayTrccMainPage: boolean
    displayMsntHistory: boolean
    callSetMenuType: (type: CommTypes, action?: string) => void
    menuType: CommTypes[]
    disableTitle: {
        default: string
    }
    isStandalone: boolean
    setViewMore(expand: boolean): void
    viewMore: boolean
    isMobile: boolean
    onMenuMinimize(e: MouseEvent): void
    isMenuMinimize: boolean
    displayNewMailApp: boolean
    notificationEvent(): void
    openChatApp(commType: CommTypes, initChatTopic?: boolean): void
    chatCommType: CommTypes[]
    displayNewChatApp: boolean
    callSetNewChatMenuType: (type: CommTypesAndOther, action?: string) => void
    newChatMenuType?: CommTypesAndOther
}
