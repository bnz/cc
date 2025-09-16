import { CommTypes } from "../../../../../constants"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { faPencilAlt } from "@fortawesome/free-solid-svg-icons"
import { UnreadMailappCount } from "./UnreadMailappCount"
import { UnreadChatCount } from "./UnreadChatCount"
import { UnreadFacebookCount } from "./UnreadFacebookCount"
import { UnreadWhatsappCount } from "./UnreadWhatsappCount"
import { CommTypesAndOther } from "../typedefs";

type CountBadgeResolverProps = {
    type: CommTypesAndOther
}

export function CountBadgeResolver({ type }: CountBadgeResolverProps) {
    switch (type) {

        case CommTypes.notes:
            return (
                <span className="notesIcon badge">
                    <FontAwesomeIcon icon={faPencilAlt} />
                </span>
            )

        case CommTypes.mailapp:
            return <UnreadMailappCount />

        case CommTypes.chat:
            return <UnreadChatCount />

        case CommTypes.facebook:
            return <UnreadFacebookCount />

        case CommTypes.whatsapp:
            return <UnreadWhatsappCount />

        default:
            return null
    }
}
