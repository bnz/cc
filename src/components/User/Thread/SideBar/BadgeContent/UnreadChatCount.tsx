import { BadgeContent } from "./BadgeContent";
import { useSideBar } from "../SideBarProvider";
import { CommTypes } from "../../../../../constants";

export function UnreadChatCount() {
    const { unreadChatCount } = useSideBar()

    if (unreadChatCount <= 0) {
        return null
    }

    return (
        <BadgeContent
            count={unreadChatCount}
            countType={1}
            type={CommTypes.chat}
        />
    )
}
