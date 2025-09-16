import { GmailCountParam } from '../../components/User/UserInterface'
import {
    PENDING,
    MAIL_BOX_API_SUCCESS,
    ERROR,
    MESSAGE_DATA_API_SUCCESS,
    THREAD_MESSAGE_ID_API_SUCCESS,
    GET_SETTING_API_SUCCESS,
    CREATE_CHILD_SESSION_API_SUCCESS,
    GMAIL_COUNT_API_SUCCESS,
    GMAIL_COUNT_API_ERROR,
    EMAIL_BY_UID_API_SUCCESS,
    EMAIL_BY_UID_API_ERROR,
    EMAIL_BY_URL_API_SUCCESS,
    EMAIL_BY_URL_API_ERROR,
    GET_THREADS_COUNT_SUCCESS,
    GET_THREADS_COUNT_ERROR,
} from '../constants'
import {
    getAvailableMailboxes,
    getMessageData,
    getByThreadMessageId,
    getSettings,
    createChildSession,
    getGmailCount,
    getEmailByUid,
    getEmailByUrl,
    getThreadsCount,
    readNotification,
} from '../effects/user'

// DONE
export function GetAvailableMailBoxes(params: any, type: any) {
    return async function (dispatch: (arg0: { type: string; payload?: any; error?: any; }) => void) {
        dispatch({ type: PENDING })
        try {
            const response = await getAvailableMailboxes(params).then(function (res) {
                return res
            })

            console.log("thunk", { "GetAvailableMailBoxes": response.data })

            dispatch({ type: MAIL_BOX_API_SUCCESS, payload: response.data })
        } catch (err: any) {
            dispatch({ type: ERROR, error: err.response })
        }
    }
}

// DONE
export function GetMessageData(params: any) {
    return async function (dispatch: (arg0: { type: string; payload?: any; error?: any; }) => void) {
        dispatch({ type: PENDING })
        try {
            const response = await getMessageData(params).then(function (res) {
                return res
            })

            console.log("thunk", { "GetMessageData": response.data })

            dispatch({ type: MESSAGE_DATA_API_SUCCESS, payload: response.data })
        } catch (err: any) {
            dispatch({ type: ERROR, error: err.response })
        }
    }
}

// DONE
export function GetByThreadMessageId(params: any) {
    return async function (dispatch: (arg0: { type: string; payload?: any; error?: any; }) => void) {
        dispatch({ type: PENDING })
        try {
            const response = await getByThreadMessageId(params).then(function (res) {
                return res
            })

            console.log("thunk", { "GetByThreadMessageId": response.data })

            dispatch({ type: THREAD_MESSAGE_ID_API_SUCCESS, payload: response.data })
        } catch (err: any) {
            dispatch({ type: ERROR, error: err.response })
        }
    }
}

// DONE
export function GetSettings(params: any, url: any) {
    return async function (dispatch: (arg0: { type: string; payload?: any; error?: any; }) => void) {
        dispatch({ type: PENDING })
        try {
            const response = await getSettings(params, url).then(function (res) {
                return res
            })

            console.log("thunk", { "GetSettings": response.data })

            dispatch({ type: GET_SETTING_API_SUCCESS, payload: response.data })
        } catch (err: any) {
            dispatch({ type: ERROR, error: err.response })
        }
    }
}

// DONE
export function CreateChildSession(params: any) {
    return async function (dispatch: (arg0: { type: string; payload?: any; error?: any; }) => void) {
        dispatch({ type: PENDING })
        try {
            const response = await createChildSession(params).then(function (res) {
                return res
            })

            console.log("thunk", { "CreateChildSession": response.data })

            dispatch({ type: CREATE_CHILD_SESSION_API_SUCCESS, payload: response.data })
        } catch (err: any) {
            dispatch({ type: ERROR, error: err.response })
        }
    }
}

// DONE
export function GetGmailCount(params: GmailCountParam) {
    return async function (dispatch: (arg0: { type: string; payload?: any; error?: any; }) => void) {
        dispatch({ type: PENDING })
        try {
            const response = await getGmailCount(params).then(function (res) {
                return res
            })

            console.log("thunk", { "GetGmailCount": response.data })

            dispatch({ type: GMAIL_COUNT_API_SUCCESS, payload: response.data })
        } catch (err: any) {
            dispatch({ type: GMAIL_COUNT_API_ERROR, error: err.response })
        }
    }
}

// DONE
export function GetEmailByUid(params: any) {
    return async function (dispatch: (arg0: { type: string; payload?: any; error?: any; }) => void) {
        dispatch({ type: PENDING })
        try {
            const response = await getEmailByUid(params).then(function (res) {
                return res
            })

            console.log("thunk", { "GetEmailByUid": response.data })

            dispatch({ type: EMAIL_BY_UID_API_SUCCESS, payload: response.data })
        } catch (err: any) {
            dispatch({ type: EMAIL_BY_UID_API_ERROR, error: err.response })
        }
    }
}

// DONE
export function GetEmailByUrl(params: any) {
    return async function (dispatch: (arg0: { type: string; payload?: any; error?: any; }) => void) {
        dispatch({ type: PENDING })
        try {
            const response = await getEmailByUrl(params).then(function (res) {
                return res
            })

            console.log("thunk", { "GetEmailByUrl": response.data })

            dispatch({ type: EMAIL_BY_URL_API_SUCCESS, payload: response.data })
        } catch (err: any) {
            dispatch({ type: EMAIL_BY_URL_API_ERROR, error: err.response })
        }
    }
}

// DONE
export function GetThreadsCount(params: any) {
    return async function (dispatch: (arg0: { type: string; payload?: any; error?: any; }) => void) {
        dispatch({ type: PENDING })
        try {
            const response = await getThreadsCount(params).then(function (res) {
                return res
            })

            console.log("thunk", { "GetThreadsCount": response.data })

            dispatch({ type: GET_THREADS_COUNT_SUCCESS, payload: response.data })
        } catch (err: any) {
            dispatch({ type: GET_THREADS_COUNT_ERROR, error: err.response })
        }
    }
}

// DONE
export function ReadNotification(params: any) {
    return async function () {
        try {
            console.log("Read Notification", params)
            const response = await readNotification(params)
            console.log("thunk", "Read notification response", response)
        } catch (err: any) {
            console.log("Error while reading the notification", err.response)
        }
    }
}
