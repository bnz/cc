import { UserState } from "../../../UserInterface"
import { GetSettings } from "../../../../../redux/actions/userActions"
import { LOCAL_DEV_TRAVEL_URL, STAGE_ENTRY_POINT } from "../../../../../common/constants"

export function getSettings(state: UserState) {
    let url: string | undefined = undefined

    if (
        !window.location.hostname.includes(STAGE_ENTRY_POINT) &&
        !window.location.hostname.includes(LOCAL_DEV_TRAVEL_URL)
    ) {
        url = window.location.origin.replace("center", "plugin")
    }

    if (state.projectType) {
        GetSettings({ projectType: state.projectType }, url)
    }
}
