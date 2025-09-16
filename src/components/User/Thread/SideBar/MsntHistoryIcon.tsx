import { CommTypes } from "../../../../constants";
import cx from "classnames";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { iconClassLists } from "./typedefs";
import { useSideBar } from "./SideBarProvider";

export function MsntHistoryIcon() {
    const { classes, menuType, unreadNotificationCount, setTile, setType } = useSideBar()

    const type = CommTypes.notification

    return (
        <div
            id={`${type}disabled`}
            // key={type} // TODO WHY?
            title={setTile(type, false, false)}
            onClick={function (event) {
                setType(event, type)
            }}
            className={cx("trccPluginMenuIcon", classes.trccPluginAppOuter, {
                [classes.trccPluginActive]: menuType.includes(type),
                [`${type}Color`]: menuType.includes(type),
            })}
        >
            <p id={type} className={cx("trccMenuItem", classes.trccPluginDisabledClass)}>
                <button
                    type="button"
                    name="msnt_custom_history_toggle"
                    id="msnt_custom_history_toggle"
                    className={`msnt-custom-history-toggle`}
                >
                    <FontAwesomeIcon icon={iconClassLists[type]} />
                </button>
                {unreadNotificationCount > 0 && (
                    <span className={cx(
                        "read-badge", "dynamic-badge", `${type}`,
                        `length-${unreadNotificationCount.toString().length}`,
                    )}>
                        {unreadNotificationCount}
                    </span>
                )}
            </p>
            <div className="trccCommTypeLabel">Notification</div>
        </div>
    )
}
