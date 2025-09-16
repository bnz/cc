import { BadgeContent } from "./BadgeContent"
import { useSideBar } from "../SideBarProvider"
import { CommTypes } from "../../../../../constants"

export function UnreadFacebookCount() {
    const { unreadFacebookCount } = useSideBar()


    if (unreadFacebookCount <= 0) {
        return null
    }

    return (
        <BadgeContent
            count={unreadFacebookCount}
            countType={1}
            type={CommTypes.facebook}
        />
    )
}
