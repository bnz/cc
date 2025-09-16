const host = window.location.host
let APIURL = ''
let SENTRYURL = ''

function findDomain(domain: string) {
    if (host.includes(domain)) {
        return host
    }
    return domain
}

export const LOCAL_DEV_TRAVEL_URL = 'cc.dev-travel.com'
let domain = "stage-travel.com/"
// let domain = "dev-travel.com/"
let service = ''
let newMail = 'https://mailapp-test.'

switch (host) {

    case findDomain('services.asaptickets.com'):
        service = "services."
        domain = "asaptickets.com/"
        break

    case findDomain('asaptickets.com'):
        SENTRYURL = 'https://fa159e8bfa3f4c9b92a42cebab2e64b4@sentry.asaptickets.com/25'
        domain = "asaptickets.com/"
        break

    case findDomain('skyluxtravel.com'):
        domain = "skyluxtravel.com/"
        SENTRYURL = 'https://fa159e8bfa3f4c9b92a42cebab2e64b4@sentry.asaptickets.com/25'
        break

    case LOCAL_DEV_TRAVEL_URL:
        APIURL = 'https://cc-api.dev-travel.com/api/'
        SENTRYURL = 'https://a6212216e33a4a09a80e3be36f450f32@sentry.stage-travel.com/13'
        break

    case 'localhost:3001':
    case 'localhost:3002':
        APIURL = 'http://localhost:3000/api/'
        SENTRYURL = 'https://a6212216e33a4a09a80e3be36f450f32@sentry.stage-travel.com/13'
        break

    default:
        newMail = 'https://mailapp-client.'
        APIURL = 'https://communication-plugin.stage-travel.com/api/'
        SENTRYURL = 'https://a6212216e33a4a09a80e3be36f450f32@sentry.stage-travel.com/13'
}

export const MAIL_URL = 'https://mailapp.' + domain // + "dev-travel.com/"
export const STAGE_ENTRY_POINT = 'entry-point.stage-travel.com'
export const TRCC_PLUGIN_API_URL = APIURL || "https://communication-plugin." + domain + 'api/'
export const SENTRY_URL = SENTRYURL
export const REMINDER_URL = 'https://reminders.' + domain
export const REMINDER_LOADER_URL = REMINDER_URL + 'loader.js'
export const BUNDLE_URL = MAIL_URL + 'bundle/dist/mails.bundle.js'
export const NEW_BUNDLE_URL = newMail + "dev-travel.com/" + 'client/dist-plugin/mail-app-plugin.js'
export const NOTES_URL = 'https://notes.' + domain
export const MAIN_PAGE_URL = "https://main-page." + service + domain
export const NEW_CHAT_LOADER_URL = 'https://messenger-service-chat-fe.' + domain + 'chatLoader.js'

export const commTypeDisableTitle = {
    withinObj: {
        default: '{commType} is not available for this client.',
    },
    withoutObj: {
        default: '{commType} is not available at the moment.',
    },
}

export const CHAT_APP_HEIGHT = 483
export const WHATSAPP_APP_HEIGHT = 488

export const NOTIFICATION_EVENT_LISTNER = 'trccNotificationEventListner'
export const CHAT_LOADER_URL = '/messenger-service-RFGBSSWE45HT67/dist/cms/chatLoader'
