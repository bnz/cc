import {
    CHAT_LOADER_URL,
    BUNDLE_URL,
    REMINDER_LOADER_URL,
    NOTES_URL,
    REMINDER_URL,
    MAIN_PAGE_URL,
} from "../common/constants"
import {
    CommTypes,
    EVENT_TRCC_PLUGIN_LOADED,
    STANDALONE,
    TRCC_STANDALONE,
    REMINDER_PLUGIN_PARAM_STORE_KEY, PLUGIN_PARAMS_STORE_KEY,
} from "../constants"
import type { PluginParams, LoadCommAppParam, NotesPluginParams, ParsedJson } from "../typedefs"
import { createReminderModal, handleReminderModalClose } from "./dom"
import { loadAppCommon } from "./loaderUtils"

export function loadScript(src: string, type: "module" | "text/javascript" = "module") {
    const script = document.createElement("script")
    script.src = src
    script.defer = true
    script.type = type
    document.head.appendChild(script)
    return script
}


function $c({ id, classes, appendTo }: { id?: string, classes?: string[], appendTo?: HTMLElement }) {
    const el = document.createElement("div")

    if (id) {
        el.id = id
    }

    if (classes && classes.length) {
        classes.forEach(function (c) {
            el.classList.add(c)
        })
    }

    if (appendTo) {
        appendTo.appendChild(el)
    }

    return el
}

type $sProps = {
    src: string,
    defer?: boolean,
    appendTo?: HTMLElement,
    onload?: VoidFunction
    type?: "module" | "text/javascript"
}

function $cs({ src, defer, appendTo, onload, type = "module" }: $sProps) {
    const el = document.createElement("script")
    el.src = src
    el.type = type

    if (defer !== undefined) {
        el.defer = defer
    }

    if (appendTo) {
        appendTo.appendChild(el)
    }

    if (onload) {
        el.onload = onload
    }

    return el
}


let loaderTimer: ReturnType<typeof setInterval> | undefined

export function loadReminderApp(params: PluginParams) {
    console.log("loadReminderApp")
    loadAppCommon(
        { url: REMINDER_LOADER_URL, commType: "reminder", callbackPayload: params },
        function () {
            const modal = createReminderModal(params.source)
            window.reminderCreateEl?.(modal)

            const loaded = loadReminderInTrccPlugin()
            if (!loaded) {
                loaderTimer = setInterval(function () {
                    if (loadReminderInTrccPlugin()) {
                        clearInterval(loaderTimer)
                    }
                }, 1000)
            }

            handleReminderModalClose(params.source)
        },
    )
}

export function loadSubApplication(pluginParams: PluginParams, params: PluginParams) {
    if (params.mode) {
        window.loadThemeParamInTrcc?.(params.mode)
    }

    if (pluginParams.commTypes.includes("softphone")) {
        loadAppCommon({
            url: '/voip-webrtc-MDQ3P8IQ14YWNC/loader',
            commType: 'softphone',
        })
    }

    if (["chat", "facebook", "whatsapp"].some(function (t) {
        return pluginParams.commTypes.includes(t)
    })) {
        loadAppCommon({ url: CHAT_LOADER_URL, commType: 'chat' })
    }

    if (pluginParams.commTypes.includes("mail")) {
        loadAppCommon({ url: BUNDLE_URL, commType: "mail" })
    }

    if (pluginParams.commTypes.includes("reminder")) {
        loadReminderApp(params)
    }

    fetch(NOTES_URL + "/asset-manifest.json").then(function (r) {
        return r.json()
    }).then(function (mapping) {

        const container = $c({ id: "notes-app" })

        const modal = $c({
            classes: ["notes-modal-popup", "notes-display-none"],
            appendTo: container,
        })

        if (params.source === STANDALONE) {
            modal.classList.add("app-standalone-position", "trccApplicationMain", "position-3")
            modal.setAttribute("data-commtype", CommTypes.notes)
            document.querySelector(".trccApplicationOuter")?.appendChild(modal)
        } else {
            document.body.appendChild(modal)
        }

        $cs({
            src: NOTES_URL + mapping.files["main.js"],
            defer: true,
            appendTo: document.head,
            onload() {
                window.dispatchEvent(new CustomEvent(EVENT_TRCC_PLUGIN_LOADED, {
                    detail: { commType: CommTypes.notes },
                }))
                const notesParams: NotesPluginParams = {
                    sessionKey: pluginParams.sessionKey,
                    project: pluginParams.project,
                    businessId: pluginParams.objectRelation?.[0]?.id ?? 0,
                    businessName: pluginParams.objectRelation?.[0]?.name ?? "",
                    label: pluginParams.label,
                    source: pluginParams.source === STANDALONE ? TRCC_STANDALONE: '',
                    objectRelation: [],
                }
                window.initNotesPlugin?.(notesParams)
            },
        })
    })
}

export function loadReminderInTrccPlugin(): boolean {
    try {
        const raw = sessionStorage.getItem(PLUGIN_PARAMS_STORE_KEY)

        if (!raw) {
            return false
        }

        const parsedJson: PluginParams = JSON.parse(raw)

        if (!parsedJson.commTypes.includes(CommTypes.reminder)) {
            return true
        }

        if (typeof window.loadReminder === "function" && parsedJson.sessionKey && parsedJson.project) {
            window.loadReminder(REMINDER_URL, {
                project: parsedJson.project,
                sessionKey: parsedJson.sessionKey,
                company: parsedJson.company ?? "",
                label: parsedJson.label ?? "",
                objectRelation: parsedJson.objectRelation?.[0],
                additionalParam: parsedJson.additionalParam?.reminder ?? {},
                source: parsedJson.source === STANDALONE ? TRCC_STANDALONE: "",
            })
            return true
        }
    } catch (e) {
        console.error("loadReminderInTrccPlugin error:", e)
    }

    return false
}

export function loadTrccMainPage() {

    console.log("loadTrccMainPage")

    fetch(MAIN_PAGE_URL + "/asset-manifest.json").then(function (response) {
        return response.json()
    }).then(function (mapping) {

        //TRCC Main Page - Background blur
        $c({
            classes: ["mainpage-modal-popup-outer"],
            appendTo: document.body,
        })

        $c({
            id: "trcc-main-page-app",
            appendTo: $c({
                classes: ["mainpage-modal-popup", "mainpage-display-none"],
                appendTo: document.body,
            }),
        })

        let pluginParams = JSON.parse(sessionStorage.getItem(PLUGIN_PARAMS_STORE_KEY) || "")

        console.log("loadTrccMainPage", { pluginParams })

        let mainPageParams = {
            sessionKey: pluginParams.sessionKey,
            project: pluginParams.project,
            businessId:
                pluginParams.objectRelation &&
                pluginParams.objectRelation.length &&
                pluginParams.objectRelation[0].id
                    ? pluginParams.objectRelation[0].id
                    : 0,
            businessName:
                pluginParams.objectRelation &&
                pluginParams.objectRelation.length &&
                pluginParams.objectRelation[0].name
                    ? pluginParams.objectRelation[0].name
                    : "",
            label: pluginParams.label,
        }

        const filename = mapping.files["main.js"]

        // console.log(window.loadPatchedScript)

        // if (typeof window.loadPatchedScript === "function") {
        //     console.log("URL_URL_URL_URL", MAIN_PAGE_URL + filename)
        //     const script = window.loadPatchedScript(MAIN_PAGE_URL + filename)
        //
        //     script.onload = function () {
        //         console.log("loadTrccMainPage script.onload")
        //         window.dispatchEvent(
        //             new CustomEvent(EVENT_TRCC_PLUGIN_LOADED, {
        //                 detail: { commType: "mainPage" },
        //             }),
        //         )
        //         console.log("loadTrccMainPage", { mainPageParams })
        //         window.initTrccMainPagePlugin(mainPageParams)
        //     }
        // }

        const script = $cs({
            src: MAIN_PAGE_URL + filename,
            defer: true,
            appendTo: document.head,
            onload() {
                console.log("loadTrccMainPage script.onload")
                window.dispatchEvent(
                    new CustomEvent(EVENT_TRCC_PLUGIN_LOADED, {
                        detail: { commType: "mainPage" },
                    }),
                )
                console.log("loadTrccMainPage", { mainPageParams })
                window.initTrccMainPagePlugin(mainPageParams)
            },
        })

        console.log("loadTrccMainPage script.src", script.src)
    })
}

export function hideTrccMainPage() {

    console.log("loadTrccMainPage from hideMainPageCss")

    const mainpageModalPopup = document.getElementsByClassName("mainpage-modal-popup")[0]
    const mainpageModalPopupOuter = document.getElementsByClassName("mainpage-modal-popup-outer")[0]


    if (typeof mainpageModalPopup !== "undefined") {
        mainpageModalPopup.classList.remove("mainpage-display-block")
        mainpageModalPopup.classList.add("mainpage-display-none")
        mainpageModalPopupOuter.classList.add("mainpage-hidebackground")
        mainpageModalPopupOuter.classList.remove("mainpage-showbackground")
    }
}

export function showTrccMainPage() {

    console.log("loadTrccMainPage from showTrccMainPage")

    const mainpageModalPopup = document.getElementsByClassName("mainpage-modal-popup")[0]
    const mainpageModalPopupOuter = document.getElementsByClassName("mainpage-modal-popup-outer")[0]

    if (typeof mainpageModalPopup !== "undefined") {
        mainpageModalPopup.classList.remove("mainpage-display-none")
        mainpageModalPopup.classList.add("mainpage-display-block")
        mainpageModalPopupOuter.classList.add("mainpage-showbackground")
        mainpageModalPopupOuter.classList.remove("mainpage-hidebackground")
    }
}
