import React, { useEffect, useRef } from "react"
import { SideBar } from "./Thread/SideBar/SideBar"
import { connector, type ReduxProps } from "./state"
import { useUserReducer } from "./hooks/useUserReducer"
import useMediaQuery from "@mui/material/useMediaQuery"
import Modal from "@mui/material/Modal"
import Backdrop from "@mui/material/Backdrop"
import { LOCAL_DEV_TRAVEL_URL, MAIL_URL, STAGE_ENTRY_POINT } from "../../common/constants"
import { CreateChildSession } from "../../redux/actions/userActions"
import { addGlobalListeners, removeGlobalListeners } from "./helpers"

function UserFunctional(props: ReduxProps & { isMobile: boolean }) {
    // const [state, dispatch] = useUserReducer()
    // const timer = useRef<NodeJS.Timeout | null>(null)

    // useEffect(function () {
    //     dispatch({ type: "SET_STATE", payload: { hostUrl: "MAIL_URL" } })
    //
    //     timer.current = setInterval(function () {
    //         // updateSidebar logic
    //     }, 500)
    //
    //     return function () {
    //         if (timer.current) clearInterval(timer.current)
    //         // removeGlobalListeners equivalent
    //     }
    // }, [])

    const [state, dispatch] = useUserReducer()
    const timerRef = useRef<NodeJS.Timeout | null>(null)

    useEffect(() => {
        if (
            !window.location.hostname.includes(STAGE_ENTRY_POINT) &&
            !window.location.hostname.includes(LOCAL_DEV_TRAVEL_URL)
        ) {
            dispatch({ type: "SET_STATE", payload: { isBusiness: true } })
        }

        // sessionKey → child session
        if (state.sessionKey) {
            CreateChildSession({
                sessionKey: state.sessionKey,
                bundleUrl: state.bundleUrl,
            })
        }

        dispatch({ type: "SET_STATE", payload: { hostUrl: MAIL_URL } })

        timerRef.current = setInterval(() => {
            // updateSideBar(state, dispatch)
        }, 500)

        addGlobalListeners({ dispatch, state })

        window.trccNotificationEvent = (params: any) => {

        }

        window.openTrccApp = (params: any, action = "") => {

        }

        return () => {
            removeGlobalListeners()
            if (timerRef.current) {
                clearInterval(timerRef.current)
            }
        }
    }, [state.sessionKey])

    const handleClose = () => {
        dispatch({ type: "SET_STATE", payload: { isModalOpen: false } })
    }

    return (
        <>
            <SideBar />
            <Modal
                open={state.isModalOpen}
                aria-labelledby="simple-modal-title"
                aria-describedby="simple-modal-description"
                closeAfterTransition
                onClose={handleClose}
                BackdropComponent={Backdrop}
                BackdropProps={{ timeout: 500 }}
            >
                <div className="chat-modal">{state.commType}</div>
            </Modal>
            <div className="new-mail-modal"></div>
            <div className="mail-modal"></div>
            <div className="compose-mail-section"></div>
            <div
                className="modal-backdrop fade"
                onClick={function () {
                    dispatch({ type: "SET_STATE", payload: { isModalOpen: false } })
                }}
            />
        </>
    )
}

function UserWithMediaQuery(props: ReduxProps) {
    const isMobile = useMediaQuery("(max-width:480px)")
    return <UserFunctional {...props} isMobile={isMobile} />
}

export default connector(UserWithMediaQuery)