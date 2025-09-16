import cx from "classnames"
import { BadgeContentProps } from "../typedefs"

export function BadgeContent({ count, countType, type = "" }: BadgeContentProps) {
    return (
        <span
            className={cx("dynamic-badge", type, `length-${count.toString().length}`, {
                "read-badge": countType === 1,
                "unread-badge": countType !== 1,
            })}
        >
			{count}
		</span>
    )
}
