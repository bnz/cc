export function createStandaloneContainer(commType: string, position: number): HTMLElement {
    const element = document.createElement("div")
    element.classList.add(
        "TRCCStandalone",
        "trccApplicationMain",
        "trccBorder",
        "hide",
        "app-standalone-position",
        `position-${position}`,
    )
    element.setAttribute("data-commtype", commType)
    element.setAttribute("id", `${commType}Container`)
    return element
}

export function ensureContainerIsMounted(
    element: HTMLElement,
    parentClass = "trccApplicationOuter",
): boolean {
    const container = document.getElementsByClassName(parentClass)?.[0]
    if (container) {
        container.appendChild(element)
        return true
    }
    return false
}

export function retryAppendContainer(
    element: HTMLElement,
    parentClass: string,
    intervalRef: { current: NodeJS.Timeout | null },
) {
    console.log("retryAppendContainer", { parentClass })

    const success = ensureContainerIsMounted(element, parentClass)
    if (!success) {
        intervalRef.current = setInterval(function () {
            if (ensureContainerIsMounted(element, parentClass) && intervalRef.current) {
                clearInterval(intervalRef.current)
            }
        }, 100)
    }
}

export function putElement(
    element: HTMLElement,
    interval?: NodeJS.Timeout | string | number,
): boolean {
    const wrapper = document.getElementsByClassName("trccApplicationOuter")[0]
    if (wrapper) {
        if (interval) clearInterval(interval)
        wrapper.appendChild(element)
        return true
    }
    return false
}
