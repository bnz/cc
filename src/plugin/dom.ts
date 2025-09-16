import { CommTypes, STANDALONE } from "../constants"

export function createReminderModal(source?: string) {
    console.log("createReminderModal", source)

    const modal = document.createElement("div")
    modal.classList.add("rmnd-display-none", "reminder-modal-popup")

    if (source === STANDALONE) {
        modal.classList.add("app-standalone-position", "trccApplicationMain", "position-4")
        modal.setAttribute("data-commtype", CommTypes.reminder)
        document.querySelector(".trccApplicationOuter")?.appendChild(modal)
    } else {
        document.body.appendChild(modal)
    }

    return modal
}

export function toggleReminderModal(callback: () => void) {
    const reminderModalPopup = document.getElementsByClassName("reminder-modal-popup")

    if (reminderModalPopup && reminderModalPopup.length > 0 && reminderModalPopup[0] && reminderModalPopup[0].classList.contains("rmnd-display-none")) {
        showReminderModal()
        callback()
    } else {
        hideReminderModal("from toggleReminderModal")
    }
}

export function showReminderModal() {
    const reminderModalPopup = document.getElementsByClassName("reminder-modal-popup")

    if (reminderModalPopup && reminderModalPopup.length > 0 && reminderModalPopup[0]) {
        reminderModalPopup[0].classList.remove("rmnd-display-none")
        reminderModalPopup[0].classList.add("rmnd-display-block")
    }
}

export function hideReminderModal(flag?: string) {
    console.log("hideReminderModal", flag)

    const reminderModalPopup = document.getElementsByClassName("reminder-modal-popup")

    if (reminderModalPopup && reminderModalPopup.length > 0 && reminderModalPopup[0]) {
        reminderModalPopup[0].classList.remove("rmnd-display-block")
        reminderModalPopup[0].classList.add("rmnd-display-none")
    }
}


export function createNotesModal(source?: string) {
    const container = document.createElement("div")
    container.id = "notes-app"

    const modal = document.createElement("div")
    modal.classList.add("notes-modal-popup", "notes-display-none")
    modal.appendChild(container)

    if (source === STANDALONE) {
        modal.classList.add("app-standalone-position", "trccApplicationMain", "position-3")
        modal.setAttribute("data-commtype", CommTypes.notes)
        document.querySelector(".trccApplicationOuter")?.appendChild(modal)
    } else {
        document.body.appendChild(modal)
    }

    return modal
}

export function handleReminderModalClose(source?: string) {
    document.addEventListener("click", function (event) {
        const cmsLayout = document.querySelector(".cms-layout")
        const modal = document.querySelector(".reminder-modal-popup") as HTMLElement | null
        const disabled = document.getElementById("reminderdisabled")
        const trccRoot = document.getElementById("trcc-root")
        const closeButton = document.querySelector(".rmnd-close-button")

        let clickedOutside = true
        let closeClicked = false

        if (source !== STANDALONE) {
            if (cmsLayout?.contains(event.target as Node)) {
                clickedOutside = false
            }
            if (trccRoot?.contains(event.target as Node)) {
                clickedOutside = false
            }
            if (disabled?.contains(event.target as Node)) {
                clickedOutside = true
            }
        }

        if (closeButton?.contains(event.target as Node)) {
            clickedOutside = false
            closeClicked = true
        }

        if (modal && (modal.classList.contains("rmnd-display-block") || closeClicked) && clickedOutside) {
            modal.classList.remove("rmnd-display-block")
            modal.classList.add("rmnd-display-none")
            document.dispatchEvent(new CustomEvent("closeTrccApp", { detail: { project: CommTypes.reminder } }))
        }
    })
}

export function handleNotesModalClose(source?: string) {
    document.addEventListener("click", function (event) {
        const cmsLayout = document.querySelector(".cms-layout")
        const modal = document.querySelector(".notes-modal-popup") as HTMLElement | null
        const disabled = document.getElementById("notesdisabled")
        const trccRoot = document.getElementById("trcc-root")
        const closeButton = document.querySelector(".notesCloseButton")

        let clickedOutside = true

        if (source !== STANDALONE) {
            if (cmsLayout?.contains(event.target as Node)) {
                clickedOutside = false
            }
            if (trccRoot?.contains(event.target as Node)) {
                clickedOutside = false
            }
            if (disabled?.contains(event.target as Node)) {
                clickedOutside = true
            }
        }

        if (closeButton?.contains(event.target as Node)) {
            clickedOutside = false
        }

        if (modal && modal.classList.contains("notes-display-block") && clickedOutside) {
            modal.classList.remove("notes-display-block")
            modal.classList.add("notes-display-none")
            document.dispatchEvent(new CustomEvent("closeTrccApp", { detail: { project: CommTypes.notes } }))
        }
    })
}
