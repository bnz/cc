import { UserState } from "../UserInterface"

export function setCommHighlightCount(
    state: Pick<UserState, "commTypes" | "commCounts" | "checkPercentage">,
    update: (newState: Partial<UserState>) => void,
) {
    let mail = true
    let commType = 0

    state.commTypes.forEach(function (item) {
        const commCounts = state.commCounts?.[item as keyof typeof state.commCounts]

        const isInvalid =
            !commCounts ||
            isNaN(Number(commCounts.to)) ||
            isNaN(Number(commCounts.from)) ||
            commCounts.to < 1 ||
            commCounts.from < 1

        if (isInvalid) {
            if (item === "mail") mail = false
            return
        }

        if (!state.checkPercentage && commCounts.to > 0 && commCounts.from > 0) {
            update({ checkPercentage: true })
        }

        if (commCounts.from > 0) {
            commType += 1
        }
    })

    if (commType > 0 && !mail && state.email.length > 0) {
        update({ commHighlightCount: commType })
    }

    return commType > 1
}

export function calculateAnswerRatio(
    state: Pick<UserState, "commTypes" | "commCounts" | "highlight">,
    update: (partial: Partial<UserState>) => void,
) {
    let percentage = 0
    let commType = ""
    let sameCount = false

    state.commTypes.forEach(function (item) {
        const counts = state.commCounts[item as keyof typeof state.commCounts]
        if (counts && counts.from > 0) {
            const per = (counts.to / counts.from) * 100
            const currentComm = state.commCounts[commType as keyof typeof state.commCounts]

            if (percentage < per) {
                percentage = per
                commType = item
                sameCount = false
            } else if (percentage === per && currentComm && counts.from > currentComm.from) {
                commType = item
                sameCount = false
            } else if (percentage === per && currentComm && counts.from === currentComm.from) {
                sameCount = true
            }
        }
    })

    if (commType && !sameCount) {
        update({
            highlight: {
                ...state.highlight,
                [commType]: percentage,
            },
        })
    }
}
