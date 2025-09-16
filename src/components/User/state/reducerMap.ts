import { connect, type ConnectedProps } from "react-redux"
import {
    GetAvailableMailBoxes,
    GetMessageData,
    GetByThreadMessageId,
    GetSettings,
    CreateChildSession,
    GetGmailCount,
    GetEmailByUid,
    GetEmailByUrl,
    GetThreadsCount,
    ReadNotification,
} from "../../../redux/actions/userActions"
import { UserReducerState } from "../UserInterface"

export const mapStateToProps = (state: { UserReducer: UserReducerState }) => {
    return {
        ...state.UserReducer,
        settings: state.UserReducer.settingsData,
    }
}

export const mapDispatchToProps = {
    GetAvailableMailBoxes,
    GetMessageData,
    GetByThreadMessageId,
    GetSettings,
    CreateChildSession,
    GetGmailCount,
    GetEmailByUid,
    GetEmailByUrl,
    GetThreadsCount,
    ReadNotification,
}

export const connector = connect(mapStateToProps, mapDispatchToProps)

export type ReduxProps = ConnectedProps<typeof connector>