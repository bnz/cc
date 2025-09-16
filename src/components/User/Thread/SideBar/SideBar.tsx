import "./SideBar.scss"
import cx from "classnames"
import { useSideBar } from "./SideBarProvider"
import { RenderMenuSectionFirst } from "./RenderMenuSectionFirst"
import { RenderViewMoreIcon } from "./RenderViewMoreIcon"
import { TrccMainPageIcon } from "./TrccMainPageIcon"
import { RenderMenuSectionSecond } from "./RenderMenuSectionSecond"
import { SideBarWrapper } from "./SideBarWrapper"
import { useUserContext } from "../../User2/User2Provider"

export function SideBar() {
    const { isMobile, onMenuMinimize, classes, isStandalone, label } = useSideBar()

    const { viewMore, objectRelation, isObjectRelation } = useUserContext()

    return (
        <SideBarWrapper>
            <div className="trccMenuSection trccFirstMenu">
                {!isObjectRelation && (
                    <div className="object-relation-div">
                        <span>{typeof label !== "undefined" && label !== "" ? label + ":": ""}</span>
                        <span>{objectRelation[0]?.id}</span>
                    </div>
                )}
                <TrccMainPageIcon type="mainPage" />
                <div className={cx(classes.trccPluginCommSeperator, { trccPluginLineSeperator: isStandalone })} />
                <RenderMenuSectionFirst />
                <RenderViewMoreIcon device="mobile" visible={isStandalone && isMobile} />
            </div>
            <div className={cx("trccMenuSection", "trccSecondMenu", { expand: viewMore })}>
                <div onClick={onMenuMinimize} className={cx("trccSecondMenuBar", { trccSecondMenuBarShow: isMobile })}>
                    <span />
                </div>
                <div className="trccSecondMenuItems">
                    <RenderMenuSectionSecond />
                </div>
            </div>
            <RenderViewMoreIcon device="desktop" visible={isStandalone && !isMobile} />
        </SideBarWrapper>
    )
}
