import axios from 'axios'

export function getRequest(URL: string) {
    return axios.get(URL)
}

export function postRequest(URL: string, data: any) {
    return axios.post(URL, data)
}

// export const putRequest = (URL: string, data: any) => {
//     return axios.put(URL, data)
// }
//
// export const deleteRequest = (URL: string) => {
//     return axios.delete(URL)
// }
