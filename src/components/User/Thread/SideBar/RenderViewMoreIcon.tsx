import cx from "classnames"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { faCompressAlt, faEllipsisH, faExpandAlt } from "@fortawesome/free-solid-svg-icons"
import { useSideBar } from "./SideBarProvider"

type RenderViewMoreIconProps = {
    device: string
    visible: boolean
}

export function RenderViewMoreIcon({ device, visible }: RenderViewMoreIconProps) {
    const { classes, setViewMore, viewMore } = useSideBar()

    if (!visible) {
        return null
    }

    return (
        <div
            className={cx("trccPluginMenuIcon", classes.trccPluginAppOuter, "trccViewMoreSection", device)}
            onClick={function () {
                setViewMore(viewMore)
            }}
        >
            <p className={cx("trccMenuItem", classes.trccPluginMainPage, "viewMoreColor", { expand: viewMore })}>
                <i>
                    <FontAwesomeIcon
                        icon={device === "mobile" ? faEllipsisH: viewMore ? faCompressAlt: faExpandAlt}
                    />
                </i>
            </p>
            <div className="trccCommTypeLabel">
                {device === "mobile" ? "More": viewMore ? "Collapse menu": ""}
            </div>
        </div>
    )
}