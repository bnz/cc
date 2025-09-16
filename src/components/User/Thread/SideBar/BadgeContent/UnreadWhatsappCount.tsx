import { BadgeContent } from "./BadgeContent"
import { useSideBar } from "../SideBarProvider"
import { CommTypes } from "../../../../../constants"

export function UnreadWhatsappCount() {
    const { unreadWhatsappCount } = useSideBar()

    if (unreadWhatsappCount <= 0) {
        return null
    }

    return (
        <BadgeContent
            count={unreadWhatsappCount}
            countType={1}
            type={CommTypes.whatsapp}
        />
    )
}
