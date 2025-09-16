import { CommTypes, NEW_CHAT, NEW_MAIL } from "../../../../constants"
import cx from "classnames"
import { MsntHistoryIcon } from "./MsntHistoryIcon"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { iconClassLists, SEPERATOR } from "./typedefs"
import { useSideBar } from "./SideBarProvider"
import { CountBadgeResolver } from "./BadgeContent/CountBadgeResolver"

export function RenderMenuSectionSecond() {
    const {
        commTypesStaticArray,
        highlight,
        classes,
        isStandalone,
        commTypes,
        isObjectRelation,
        displayNewMailApp,
        newChatMenuType,
        setType,
        setTile,
        menuType,
    } = useSideBar()

    return (
        <>
            {commTypesStaticArray.slice(4).map(function (type, index) {

                // console.log("a-> second", type, { commTypes })

                const isDisabled = !commTypes.includes(type as CommTypes)
                const isPreferred = !isObjectRelation && type in highlight && highlight[type] > 0
                const isHidden = !displayNewMailApp && type === NEW_MAIL
                const isNewChatMenuSelected = newChatMenuType === NEW_CHAT && type === NEW_CHAT

                switch (type) {
                    case SEPERATOR:
                        return (
                            <div key={type + index} className={cx(classes.trccPluginCommSeperator, {
                                trccPluginLineSeperator: isStandalone,
                            })} />
                        )

                    case CommTypes.notification:
                        return (
                            <MsntHistoryIcon key={type + index} />
                        )

                    default:
                        return (
                            <div
                                key={type + index}
                                id={`${type}disabled`}
                                onClick={function (event) {
                                    console.log({ type, isDisabled, isPreferred, isHidden })

                                    if (!isDisabled) {
                                        setType(event, type)
                                    }
                                }}
                                title={setTile(type, isDisabled, isPreferred)}
                                className={cx('trccPluginMenuIcon', classes.trccPluginAppOuter, {
                                    trccHideComponent: isHidden,
                                    [classes.trccPluginActive]: menuType.includes(type as CommTypes) || isNewChatMenuSelected,
                                    [type + 'Color']: menuType.includes(type as CommTypes),
                                    chatColor: isNewChatMenuSelected,
                                })}
                            >
                                <p id={type} className={cx("trccMenuItem", {
                                    "highlight-p": isPreferred,
                                    [classes.trccPluginDisabledClass]: isDisabled,
                                })}>
                                    <i className={type}>
                                        <FontAwesomeIcon
                                            icon={iconClassLists[type]}
                                            className={cx({ highlight: isPreferred })}
                                        />
                                    </i>
                                    <CountBadgeResolver type={type} />
                                </p>
                                <div className="trccCommTypeLabel">{type}</div>
                            </div>
                        )

                }
            })}
        </>
    )
}
