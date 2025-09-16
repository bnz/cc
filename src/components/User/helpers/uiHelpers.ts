export function toggleClass(element: Element | null | undefined, className: string, enable: boolean) {
    if (!element) {
        return
    }
    element.classList[enable ? "add": "remove"](className)
}

export function toggleModalBackdrop(show: boolean) {
    const backdrop = document.querySelector(".modal-backdrop")
    if (backdrop) {
        backdrop.className = show ? "modal-backdrop fade in": "modal-backdrop fade"
    }
}

export function getCloseButtonFromMailApp(element: Element): Element | null {
    const children = element.childNodes[0]?.childNodes || []
    for (let i = 0; i < children.length; i++) {
        if ((children[i] as Element)?.getAttribute?.("data-dismiss") === "modal") {
            return children[i] as Element
        }
    }
    return null
}

export function hideElementByClass(className: string, hiddenClass = "hide") {
    const element = document.getElementsByClassName(className)?.[0]
    if (element) {
        element.classList.add(hiddenClass)
    }
}

export function showElementByClass(className: string, shownClass = "expand") {
    const element = document.getElementsByClassName(className)?.[0]
    if (element) {
        element.classList.add(shownClass)
    }
}

export function clearElementContent(selector: string) {
    const element = document.querySelector(selector)
    if (element) {
        element.innerHTML = ""
    }
}

export function hideAllStandalone() {
    document.querySelectorAll('.TRCCStandalone').forEach(function (elem) {
        elem.classList.add('hide')
    })
}
