import {
    MAIL_BOX_API_SUCCESS,
    PENDING,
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
} from '../constants'

const initialState = {
    pending: false,
    isLoading: false,
    listLoader: false,
    hasErrored: false,
    mailBoxData: [],
    messageDataByThread: [],
    settingsData: [],
    dashboardData: [],
    gmailCount: {},
    gmailCountError: {},
    emailByUid: {},
    emailByUidError: {},
    emailByUrl: {},
    emailByUrlError: {},
    threadsGroupCount: {},
    error: {},
}

export function UserReducer(state = initialState, action: { type: string; error: any; payload: any; }) {
    switch (action.type) {
        case PENDING:
            return {
                ...state,
                pending: true,
            }
        case ERROR:
            return {
                ...state,
                pending: false,
                error: action.error,
            }
        case MAIL_BOX_API_SUCCESS:
            return {
                ...state,
                pending: false,
                mailBoxData: action.payload,
            }
        case MESSAGE_DATA_API_SUCCESS:
            return {
                ...state,
                pending: false,
                messageDataByThread: action.payload,
            }
        case THREAD_MESSAGE_ID_API_SUCCESS:
            return {
                ...state,
                pending: false,
                threadMessageIdData: action.payload,
            }
        case GET_SETTING_API_SUCCESS:
            return {
                ...state,
                pending: false,
                settingsData: action.payload.data,
            }
        case CREATE_CHILD_SESSION_API_SUCCESS:
            return {
                ...state,
                pending: false,
                dashboardData: action.payload,
            }
        case GMAIL_COUNT_API_SUCCESS:
            return {
                ...state,
                pending: false,
                gmailCount: action.payload,
            }
        case GMAIL_COUNT_API_ERROR:
            return {
                ...state,
                pending: false,
                gmailCountError: action.error,
            }
        case EMAIL_BY_UID_API_SUCCESS:
            return {
                ...state,
                pending: false,
                emailByUid: action.payload,
            }
        case EMAIL_BY_UID_API_ERROR:
            return {
                ...state,
                pending: false,
                emailByUidError: action.error,
            }
        case EMAIL_BY_URL_API_SUCCESS:
            return {
                ...state,
                pending: false,
                emailByUrl: action.payload,
            }
        case EMAIL_BY_URL_API_ERROR:
            return {
                ...state,
                pending: false,
                emailByUrlError: action.error,
            }
        case GET_THREADS_COUNT_SUCCESS:
            return {
                ...state,
                pending: false,
                threadsGroupCount: action.payload,
            }
        default:
            return state
    }
}
