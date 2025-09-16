import { BrowserClient } from "@sentry/browser"
import { makeFetchTransport } from "@sentry/react"
import { createStackParser } from "@sentry/utils"
import { SENTRY_URL } from "./common/constants"

export const sentryClient = new BrowserClient({
    dsn: SENTRY_URL,
    integrations: [],
    transport(options) {
        return makeFetchTransport(options)
    },
    stackParser: createStackParser(),
})
