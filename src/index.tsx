import { createRoot } from "react-dom/client"
import { Provider } from "react-redux"
import configureStore from "./redux/store/configureStore"
import { App } from "./App"
import * as serviceWorker from "./serviceWorker"
import { BrowserClient } from "@sentry/browser"
import "./css/index.scss"
import { ErrorBoundary } from "./ErrorBoundary"
import { BusinessObject, ObjectRelation, PluginParams, NotesPluginParams, LoadCommAppParam } from "./typedefs"
import { sentryClient } from "./sentry"
import { pluginBridge } from "./plugin/pluginBridge"

declare global {
    interface Window {
        client: BrowserClient

        additionalTrccParam(params?: BusinessObject): void

        reinitNotesPlugin(params: {
            businessId: number
            businessName: string
            project: string | number
            additionalParam?: {
                notes?: any
            };
        }): void

        updateTrccParams(params: {
            project: string | number
            sessionKey: string
            company?: string
            label: string
            objectRelation: ObjectRelation[]
            source?: string
            additionalParam?: {
                reminder?: any
                notes?: any
            };
        }): void

        initTrccPlugin(params: PluginParams): void

        loadSubApplication(params: PluginParams): void

        reminderCreateEl(modal: HTMLDivElement): void

        loadReminder(
            url: string,
            params: {
                project: string;
                sessionKey: string;
                company: string;
                label: string;
                objectRelation?: ObjectRelation;
                additionalParam: any;
                source: string;
            },
        ): void

        initNotesPlugin(params: NotesPluginParams): void

        loadThemeParamInTrcc(theme: string): void

        loadAppCommon(params: LoadCommAppParam, callback?: (...args: any) => any): void

        loadReminderApp(params: LoadCommAppParam): void
    }
}

window.client = sentryClient

const store = configureStore({})

window.client = sentryClient

Object.assign(window, pluginBridge)

createRoot(document.getElementById("trcc-root") as HTMLElement).render(
    <ErrorBoundary>
        <Provider store={store}>
            <App />
        </Provider>
    </ErrorBoundary>,
)

serviceWorker.unregister()
