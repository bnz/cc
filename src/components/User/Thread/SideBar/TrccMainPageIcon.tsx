import cx from "classnames"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { CommTypesAndOther, iconClassLists } from "./typedefs"
import { useSideBar } from "./SideBarProvider"
import { CommTypes } from "../../../../constants"

type TrccMainPageIconProps = {
    type: CommTypesAndOther
}

export function TrccMainPageIcon({ type }: TrccMainPageIconProps) {
    const { setType, setTile, isStandalone, classes, menuType, displayTrccMainPage } = useSideBar()
    const show = displayTrccMainPage

    // console.log({ displayTrccMainPage })

    return (
        <div
            id={`${type}disabled`}
            // key={type as string} // <-- TODO
            onClick={function (event) {
                if (show) {
                    console.log("!!!!", isStandalone, type)
                    setType(event, !isStandalone ? 'closeAll': type)
                }
            }}
            title={setTile("main Page" as CommTypes, !show, false)}
            className={cx(classes.trccPluginAppOuter, {
                [classes.trccPluginActive]: menuType.includes(type as CommTypes) || isStandalone,
                mainpageColor: menuType.includes(type as CommTypes) || isStandalone,
            })}
        >
            <p id={type} className={cx("trccMenuItem", classes.trccPluginMainPage, {
                [classes.trccPluginDisabledClass]: !show,
            })}>
                <i className={type}>
                    <FontAwesomeIcon icon={iconClassLists[type]} />
                </i>
            </p>
            <div className="trccCommTypeLabel trccMainPageLabel">Main</div>
        </div>
    )
}
