import { createContext, useCallback, useContext, type MouseEvent } from "react"
import { CommTypesAndOther, SideBarProps } from "./typedefs"
import { useStyles } from "../../../../theme/Theme"
import { capitalizeFirstLetter } from "../../../../utils/capitalizeFirstLetter"
import { CommTypes, NEW_CHAT } from "../../../../constants"

export const SideBarContext = createContext<SideBarProps>({
    unreadWhatsappCount: 0,
    unreadChatCount: 0,
    unreadFacebookCount: 0,
    label: "",
    callSetMenuType(): void {
    },
    callSetNewChatMenuType(): void {
    },
    chatCommType: [],
    commTypes: [],
    commTypesStaticArray: [],
    disableTitle: { default: "" },
    disabledMailIcon: false,
    displayMsntHistory: false,
    displayNewChatApp: false,
    displayNewMailApp: true, // should be false
    displayTrccMainPage: false,
    highlight: {},
    isFromBusiness: false,
    isMenuMinimize: false,
    isMobile: false,
    isObjectRelation: false,
    isStandalone: false,
    menuType: [],
    // newChatMenuType: "",
    notificationEvent() {
    },
    objectRelation: [],
    openChatApp() {
    },
    settings: undefined,
    showDetails() {
    },
    style: {},
    threadsGroupCount: { readCount: 0, unreadCount: 0 },
    threadsGroupCountResponse: { count: 0, groupCount: 0 },
    unreadNotificationCount: 0,
    viewMore: false,
    onMenuMinimize(): void {
    },
    setViewMore(): void {
    },
})

// source, viewMore, objectRelation, isObjectRelation

export function useSideBar() {
    const props = useContext(SideBarContext)
    const classes = useStyles()

    const {
        disableTitle,
        isMobile,
        menuType,
        chatCommType,
        showDetails,
        notificationEvent,
        openChatApp,
        callSetNewChatMenuType,
        callSetMenuType,
        setViewMore,
    } = props

    function setTile(commType: CommTypesAndOther, isDisabled: boolean, isPreferred: boolean) {
        let title = disableTitle.default.replace('{commType}', commType)
        return capitalizeFirstLetter(isPreferred ? 'Customer preferred communication channel': (isDisabled ? title: commType))
    }

    const setType = useCallback(function (event: MouseEvent<HTMLDivElement>, type: CommTypesAndOther) {
        // console.log("setType", type)

        if (type === "closeAll") {
            if (isMobile) {
                type = menuType[0]

                // TODO

                const activeEl = document.getElementById(type as string)
                if (typeof activeEl !== "undefined" && activeEl) {
                    activeEl.click()
                }
            }
        } else {

            const isChatEvent = menuType.filter(function (value) {
                return chatCommType.includes(value)
            })

            const chatAppName = isChatEvent.length > 0 ? isChatEvent[0]: null
            if (type === CommTypes.notification || (isMobile && menuType.includes(CommTypes.notification))) {
                notificationEvent()
            } else if (isMobile && !chatCommType.includes(type as CommTypes) && chatAppName) {
                openChatApp(chatAppName)
            }
            if (type === NEW_CHAT) {
                callSetNewChatMenuType(type)
            } else {
                callSetMenuType(type as CommTypes)
            }
            showDetails(type)
        }
        if (isMobile) {
            setViewMore(true)
        }
    }, [isMobile, menuType, chatCommType, showDetails, notificationEvent, openChatApp, callSetNewChatMenuType, callSetMenuType, setViewMore])

    return {
        ...props,
        classes,
        setTile,
        setType,
    }
}
