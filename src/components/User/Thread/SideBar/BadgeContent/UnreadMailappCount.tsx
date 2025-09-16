import { useSideBar } from "../SideBarProvider"
import { BadgeContent } from "./BadgeContent"
import { CommTypes } from "../../../../../constants"

export function UnreadMailappCount() {
    const { threadsGroupCount: { readCount, unreadCount } } = useSideBar()

    return (
        <>
            {!unreadCount && readCount > 0 && (
                <BadgeContent
                    count={readCount}
                    countType={0}
                    type={CommTypes.mailapp}
                />
            )}
            {unreadCount > 0 && (
                <BadgeContent
                    count={unreadCount}
                    countType={1}
                    type={CommTypes.mailapp}
                />
            )}
        </>
    )
}
