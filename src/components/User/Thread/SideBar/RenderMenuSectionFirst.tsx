/* render first menu section */
import { CommTypes } from "../../../../constants"
import cx from "classnames"
import { MsntHistoryIcon } from "./MsntHistoryIcon"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { iconClassLists, SEPERATOR } from "./typedefs"
import { faPencilAlt } from "@fortawesome/free-solid-svg-icons"
import { BadgeContent } from "./BadgeContent/BadgeContent"
import { useSideBar } from "./SideBarProvider"

export function RenderMenuSectionFirst() {
    const {
        commTypesStaticArray,
        commTypes,
        isStandalone,
        isObjectRelation,
        isFromBusiness,
        disabledMailIcon,
        highlight,
        classes,
        setType,
        setTile,
        menuType,
        threadsGroupCount: { readCount, unreadCount },
        unreadChatCount,
        unreadFacebookCount,
        unreadWhatsappCount,
    } = useSideBar()

    function disableCallMessage(type: CommTypes) {
        return [CommTypes.calls, CommTypes.message].includes(type) &&
            isObjectRelation &&
            isFromBusiness &&
            !isStandalone
    }

    // console.log({commTypesStaticArray})

    return (
        <>
            {commTypesStaticArray.slice(0, 4).map(function (type, index) {

                // console.log("a-> first", type, {commTypes})

                const isDisabled = !commTypes.includes(type as CommTypes)
                    || disableCallMessage(type as CommTypes)
                    || (type === CommTypes.mailapp && disabledMailIcon)
                const isPreferred = !isObjectRelation && type in highlight && highlight[type as string] > 0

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
                                    if (!isDisabled) {
                                        setType(event, type)
                                    }
                                }}
                                style={{
                                    // outline: "1px solid #f00",
                                    // outlineOffset: -2,
                                }}
                                title={setTile(type, isDisabled, isPreferred)}
                                className={cx("trccPluginMenuIcon", classes.trccPluginAppOuter, {
                                    [classes.trccPluginActive]: menuType.includes(type as CommTypes),
                                    [`${type}Color`]: menuType.includes(type as CommTypes),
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
                                    {type === CommTypes.notes ? (
                                        <span className="notesIcon badge"><FontAwesomeIcon icon={faPencilAlt} /></span>
                                    ): null}
                                    {type === CommTypes.mailapp && (
                                        <>
                                            {!unreadCount && readCount > 0 && (
                                                <BadgeContent count={readCount} countType={0} type={type} />
                                            )}
                                            {unreadCount > 0 && (
                                                <BadgeContent count={unreadCount} countType={1} type={type} />
                                            )}
                                        </>
                                    )}
                                    {type === CommTypes.chat && unreadChatCount > 0 && (
                                        <BadgeContent count={unreadChatCount} countType={1} type={type} />
                                    )}
                                    {type === CommTypes.facebook && unreadFacebookCount > 0 && (
                                        <BadgeContent count={unreadFacebookCount} countType={1} type={type} />
                                    )}
                                    {type === CommTypes.whatsapp && unreadWhatsappCount > 0 && (
                                        <BadgeContent count={unreadWhatsappCount} countType={1} type={type} />
                                    )}
                                </p>
                                <div className="trccCommTypeLabel">{type}</div>
                            </div>
                        )
                }
            })}
        </>
    )
}
