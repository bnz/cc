import { TRCC_PLUGIN_API_URL } from '../../common/constants'
import * as Api from '../apiRoutes/apiRoutes'
import { getRequest, postRequest } from './axios'

export function getAvailableMailboxes(params: {
    userIds: number[]
    offset: number
    limit: number
}) {
    return postRequest(`${TRCC_PLUGIN_API_URL}${Api.GET_AVAILABLE_MAIL_BOXES_URL}`, params)
}

export function getMessageData(threadId: string) {
    return getRequest(`${TRCC_PLUGIN_API_URL}${Api.GET_MESSAGE_DATA_URL}?threadId=${threadId}`)
}

export function getByThreadMessageId(threadMessageId: string) {
    return getRequest(`${TRCC_PLUGIN_API_URL}${Api.GET_BY_THREAD_MESSAGE_ID_URL}?threadMessageId=${threadMessageId}`)
}

export function getSettings(params: { projectType: string }, url: string) {
    return postRequest(`${url ? `${url}/api/`: TRCC_PLUGIN_API_URL}${Api.SETTINGS}`, params)
}

export function createChildSession(params: { sessionKey: string, bundleUrl: string }) {
    const { bundleUrl } = params
    let URL
    if (bundleUrl) {
        URL = `${bundleUrl}/api/${Api.CREATE_CHILD_SESSION}`
    } else {
        URL = `${
            TRCC_PLUGIN_API_URL
            // .replace("https://", "http://")
        }${Api.CREATE_CHILD_SESSION}`
    }
    return postRequest(URL, params)
}

export function getGmailCount(params: { id: string, name: string, email: string[] }) {
    return postRequest(`${TRCC_PLUGIN_API_URL}${Api.GMAIL_COUNT_API}`, params)
}

export function getEmailByUid(email: string) {
    return getRequest(`${TRCC_PLUGIN_API_URL}${Api.GET_EMAIL_BY_UID}/${email}`)
}

export function getEmailByUrl(url: string) {
    return getRequest(url)
}

export function getThreadsCount(params: {
    sessionKey: string
    userIds: number[]
    id: string
    name: string
}) {
    return postRequest(`${TRCC_PLUGIN_API_URL}${Api.GET_THREADS_COUNT}`, params)
}

export function readNotification(params: { userId?: number, sessionKey: string, id: string }) {
    return postRequest(`${TRCC_PLUGIN_API_URL}${Api.READ_NOTIFICATION}`, params)
}
