import React, { CSSProperties, useEffect, useMemo } from "react"
import { authorization as Authorization } from "../../../common/Authorization"
import { chatCommType, PLUGIN_PARAMS_STORE_KEY } from "../../../constants"
import { SideBarContext } from "../Thread/SideBar/SideBarProvider"
import { commTypeDisableTitle } from "../../../common/constants"
import { SideBar } from "../Thread/SideBar/SideBar"
import Modal from "@mui/material/Modal"
import Backdrop from "@mui/material/Backdrop"
import { OpenTrccApp } from "./OpenTrccApp"
import { useUserContext } from "./User2Provider"

export function User2() {
    console.log("User2:::render")

    console.log("User2", { sessionKey: useUserContext().sessionKey })

    useEffect(function () {
        Authorization.isAuthorized()
    }, [])

    const globalParams: { style: CSSProperties, project: string } = useMemo(function () {
        let params = { style: {}, project: "" }

        try {
            if (sessionStorage.getItem(PLUGIN_PARAMS_STORE_KEY)) {
                params = JSON.parse(sessionStorage.getItem(PLUGIN_PARAMS_STORE_KEY) || "")
            }
        } catch (e) {
            console.log(e)
        }

        return params
    }, [])

    const {
        threadsGroupCountResponse,
        commTypes,
        objectRelation,
        isObjectRelation,
        disabledMailIcon,
        commTypesStaticArray,
        isFromBusiness,
        highlight,

        unreadChatCount,
        unreadFacebookCount,
        unreadWhatsappCount,
        unreadNotificationCount,

        displayTrccMainPage,
        displayMsntHistory,
        displayNewMailApp,
        displayNewChatApp,

        newChatMenuType,

        menuType,
        viewMore,
        isMenuMinimize,

        isModalOpen,
        commType,

        isMobile,
        isStandalone,

    } = useUserContext()

    return (
        <>
            <OpenTrccApp />
            <SideBarContext.Provider
                value={{
                    label: globalParams ? globalParams.project: "",
                    style: globalParams.style || {},

                    threadsGroupCountResponse,
                    commTypes,
                    objectRelation,
                    isObjectRelation,
                    disabledMailIcon,

                    disableTitle: commTypeDisableTitle[isObjectRelation ? "withoutObj": "withinObj"],

                    commTypesStaticArray,
                    isFromBusiness,
                    highlight,
                    unreadChatCount,
                    unreadFacebookCount,
                    unreadWhatsappCount,
                    unreadNotificationCount,

                    displayTrccMainPage,
                    displayMsntHistory,
                    displayNewMailApp,
                    displayNewChatApp,

                    menuType,
                    viewMore,
                    isStandalone,
                    isMenuMinimize,
                    isMobile,

                    newChatMenuType,


                    settings: {}, // this.props.settings,
                    threadsGroupCount: { readCount: -1, unreadCount: -1 },


                    onMenuMinimize: function () {
                        // this.onMenuMinimize
                    },
                    setViewMore: function () {
                        // this.setViewMore
                    },
                    callSetMenuType: function () {
                        // this.callSetMenuType
                    },
                    showDetails: function () {
                        // this.showDetails
                    },
                    notificationEvent: function () {
                        // this.notificationEvent
                    },
                    openChatApp: function () {
                        // this.openChatApp
                    },
                    callSetNewChatMenuType: function () {
                        // this.callSetNewChatMenuType
                    },

                    chatCommType,
                }}
            >
                <SideBar />
            </SideBarContext.Provider>
            <Modal
                open={isModalOpen}
                aria-labelledby="simple-modal-title"
                aria-describedby="simple-modal-description"
                closeAfterTransition
                onClose={function () {
                    // this.handleClose
                }}
                BackdropComponent={Backdrop}
                BackdropProps={{
                    timeout: 500,
                }}
            >
                <div className="chat-modal">{commType}</div>
            </Modal>
            <div className="new-mail-modal"></div>
            <div className="mail-modal"></div>
            <div className="compose-mail-section"></div>
            <div className="modal-backdrop fade" onClick={function () {
                // this.closeMail("")
            }}></div>
        </>
    )
}
