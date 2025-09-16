import { UserProps, UserState } from "./UserInterface"
import React, { useMemo, useState } from "react"
import { userDefaultState } from "./userDefaultState"
import { SideBarContext } from "./Thread/SideBar/SideBarProvider"
import { commTypeDisableTitle } from "../../common/constants"
import { chatCommType, STANDALONE } from "../../constants"
import { SideBar } from "./Thread/SideBar/SideBar"
import { getPluginParams } from "./getPluginParams"
import Modal from "@mui/material/Modal"
import Backdrop from "@mui/material/Backdrop"

export function UserNewAndImproved(props: UserProps) {
    const [state, setState] = useState<UserState>(userDefaultState)

    const pluginParams = useMemo(function () {
        return getPluginParams()
    }, [])

    console.log({ pluginParams })

    return (
        <>
            <SideBarContext.Provider
                value={{
                    settings: props.settings,
                    isMobile: props.isMobile,
                    threadsGroupCount: props.threadsGroupCount,

                    showDetails() {
                    },
                    callSetMenuType() {
                    },
                    setViewMore() {
                    },
                    onMenuMinimize() {
                    },
                    notificationEvent() {
                    },
                    openChatApp() {
                    },
                    callSetNewChatMenuType() {
                    },

                    threadsGroupCountResponse: state.threadsGroupCountResponse,
                    commTypes: state.commTypes,
                    objectRelation: state.objectRelation,
                    label: pluginParams.project,
                    isObjectRelation: state.isObjectRelation,
                    highlight: state.highlight,
                    style: pluginParams.style,
                    disabledMailIcon: state.disabledMailIcon,
                    isFromBusiness: state.isFromBusiness,
                    commTypesStaticArray: state.commTypesStaticArray,
                    unreadChatCount: state.unreadChatCount,
                    unreadFacebookCount: state.unreadFacebookCount,
                    unreadWhatsappCount: state.unreadWhatsappCount,
                    unreadNotificationCount: state.unreadNotificationCount,
                    displayTrccMainPage: state.displayTrccMainPage,
                    displayMsntHistory: state.displayMsntHistory,
                    displayNewMailApp: state.displayNewMailApp,
                    menuType: state.menuType,
                    disableTitle: commTypeDisableTitle[!state.isObjectRelation ? "withinObj": "withoutObj"],
                    isStandalone: state.source === STANDALONE,
                    viewMore: state.viewMore,
                    isMenuMinimize: state.isMenuMinimize,
                    chatCommType: chatCommType,
                    displayNewChatApp: state.displayNewChatApp,
                    newChatMenuType: state.newChatMenuType,
                }}
            >
                <SideBar />
            </SideBarContext.Provider>
            <Modal
                open={state.isModalOpen}
                aria-labelledby="simple-modal-title"
                aria-describedby="simple-modal-description"
                closeAfterTransition
                onClose={function () {
                    setState(function (prevState) {
                        return {
                            ...prevState,
                            isModalOpen: false,
                        }
                    })
                }}
                BackdropComponent={Backdrop}
                BackdropProps={{
                    timeout: 500,
                }}
            >
                <div className="chat-modal">{state.commType}</div>
            </Modal>
            <div className="new-mail-modal" />
            <div className="mail-modal" />
            <div className="compose-mail-section" />
            <div className="modal-backdrop fade" onClick={function () {
                // this.closeMail("")
            }} />
        </>
    )


}
