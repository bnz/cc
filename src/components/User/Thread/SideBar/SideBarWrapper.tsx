import { PropsWithChildren } from "react"
import cx from "classnames"
import { useSideBar } from "./SideBarProvider"

type SideBarWrapperProps = PropsWithChildren<{}>

export function SideBarWrapper({ children }: SideBarWrapperProps) {

    // console.log({ "useSideBar()": useSideBar() })

    const { style, menuType, viewMore, isStandalone, isMenuMinimize, classes } = useSideBar()

    if (style.marginTop) {
        style.marginTop = parseInt(style.marginTop as string, 10) + 2 + "px"
    }

    return (
        <div className={cx({ trccPluginStandaloneApp: isStandalone })}>
            <div className={cx("trccApplicationOuter", {
                hide: menuType.length === 0,
                expand: viewMore,
                minimize: isMenuMinimize,
            })} />
            <div
                className={cx(classes.trccPluginBackgroundClass, "trccPluginSidenav", {
                    expand: viewMore,
                    minimize: isMenuMinimize,
                })}
                id="trcc-plugin-sidenav"
                style={style}
            >
                <div
                    className={cx("trccMenuOuter", classes.trccMenuMain, {
                        expand: viewMore && !isMenuMinimize,
                        trccMenuMinimize: isMenuMinimize,
                    })}
                >
                    {children}
                </div>
            </div>
        </div>
    )
}
