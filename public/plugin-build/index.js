import React from "react";
import ReactDOM from "react-dom";
import { Provider } from 'react-redux';
import configureStore from './redux/store/configureStore';
import App from "./App";
import * as serviceWorker from './serviceWorker';
import { SENTRY_URL } from "./common/constants";
import { BrowserClient } from '@sentry/browser';
import './index.scss';

window.client = new BrowserClient({
    dsn: SENTRY_URL
});

const store = configureStore();
let joi = require('joi');
let pluginParams = {};
let loaderTimer;
let key = 0;

if (typeof window !== "undefined") { // needed if SSR

    let loadReminderInTrccPlugin = (REMINDER_URL) => {
        let parsedJson;
        try {
            parsedJson = JSON.parse(sessionStorage.getItem('pluginParams'));
        } catch (e) {
            parsedJson = false;
        }
        if (parsedJson && !parsedJson.commTypes.includes("reminder")) {
            if (loaderTimer) {
                clearInterval(loaderTimer);
            }
            return true;
        }
        if (window.loadReminder && parsedJson && parsedJson.sessionKey && parsedJson.project && parsedJson.company && parsedJson.commTypes.includes("reminder")) {
            if (loaderTimer) {
                clearInterval(loaderTimer);
            }

            window.loadReminder(REMINDER_URL, {
                project: parsedJson.project,
                sessionKey: parsedJson.sessionKey,
                company: parsedJson.company,
                label: pluginParams.label,
                objectRelation: parsedJson.objectRelation && parsedJson.objectRelation.length > 0 ? parsedJson.objectRelation[0] : null,
            });
            return true;
        }
        return false;
    }

    window.additionalTrccParam = (params) => {
        if (sessionStorage.getItem("additionalTrccParam") !== null && params === '') {
            sessionStorage.removeItem("additionalTrccParam");
        }
        if (params !== "" && !validateBusinessObject(params) && sessionStorage.getItem("pluginParams") !== null) {
            const param = JSON.parse(sessionStorage.getItem("pluginParams"))
            if (param.objectRelation && param.objectRelation.length > 0) {
                console.log("TRCC Additional Params", params);
                sessionStorage.setItem("additionalTrccParam", JSON.stringify(params));
            }
        }

    }

    let validateBusinessObject = (bo) => {
        const urlRegex = new RegExp(
            '^(https?:\\/\\/)?' + // protocol
            '((([a-z\\d]([a-z\\d-]*[a-z\\d])*)\\.)+[a-z]{2,}|' + // domain name
            '((\\d{1,3}\\.){3}\\d{1,3}))' + // OR ip (v4) address
            '(\\:\\d+)?(\\/[-a-z\\d%_.~+]*)*' + // port and path
            '(\\?[;&a-z\\d%_.~+=-]*)?' + // query string
            '(\\#[-a-z\\d_]*)?$',
            'i'
        );
        const positiveNumber = joi.number().integer().min(1);
        const schema = joi.object({
            recipientList: joi.alternatives()
                .try(
                    joi.object({
                        emcId: joi.array().items(positiveNumber.required()).required(),
                        phoneCcsUid: joi.array().items(joi.string()),
                        customerId: joi.array().items(positiveNumber),
                    }).min(1),
                    joi.object({
                        emcId: joi.array().items(positiveNumber),
                        phoneCcsUid: joi.array().items(joi.string().required()).required(),
                        customerId: joi.array().items(positiveNumber),
                    }).min(1),
                    joi.object({
                        emcId: joi.array().items(positiveNumber),
                        phoneCcsUid: joi.array().items(joi.string()),
                        customerId: joi.array().items(positiveNumber.required()).required(),
                    }).min(1)
                )
                .required(),
            linkPattern: joi.alternatives().try(
                joi.string().pattern(urlRegex).required(),
                joi.string().pattern(new RegExp('^/', 'i')).required()
            ),
            linkTitle: joi.string()
                .pattern(new RegExp(/^[a-zA-Z0-9-_ ]*$/))
                .min(5)
                .required()
                .messages({
                    'string.pattern.base':
                        'linkTitle will accept only alphanumeric and space with minimum of 5 characters'
                }),
            reference: joi.number().integer().required().min(1),
            referenceType: joi.string()
                .pattern(new RegExp(/^[a-zA-Z0-9]*$/))
                .min(5)
                .required()
                .messages({
                    'string.pattern.base':
                        'referenceType Will accept only alphabets and should have minimum of 5 characters'
                }),
            topicType: joi.string().optional().allow('').pattern(new RegExp(/^[a-zA-Z]*$/)).messages({
                'string.pattern.base':
                    'topicType Will accept only alphabets'
            })
        });
        const result = schema.validate(bo);
        if (result.error) {
            console.log("Additional Business Object Error - ", result.error.details[0].message);
            return true;
        }
        return false;
    }

    window.updateTrccParams = (params) => {
        let parsedJson;
        try {
            parsedJson = JSON.parse(sessionStorage.getItem('pluginParams'));
        } catch (e) {
            parsedJson = false;
        }
        if (parsedJson && parsedJson.sessionKey) {
            Object.keys(params).forEach(function (key) {
                parsedJson[key] = params[key];
            });
            key++;
            sessionStorage.removeItem("pluginParams");
            sessionStorage.setItem("pluginParams", JSON.stringify(parsedJson));
            window.reinitNotesPlugin({
                businessId: parsedJson && parsedJson.objectRelation && parsedJson.objectRelation.length > 0 && parsedJson.objectRelation[0].id ? parsedJson.objectRelation[0].id : 0,
                businessName: parsedJson && parsedJson.objectRelation && parsedJson.objectRelation.length > 0 && parsedJson.objectRelation[0].name ? parsedJson.objectRelation[0].name : 0,
                project: parsedJson && parsedJson.project ? parsedJson.project : 0,
            });
            sessionStorage.removeItem('reminderPluginParam');
            sessionStorage.setItem('reminderPluginParam', JSON.stringify({
                project: parsedJson.project,
                sessionKey: parsedJson.sessionKey,
                company: parsedJson.company,
                objectRelation: parsedJson.objectRelation && parsedJson.objectRelation.length > 0 ? parsedJson.objectRelation[0] : null,
            }));
        }
    }

    window.initTrccPlugin = (params) => {
        sessionStorage.removeItem("additionalTrccParam");
        pluginParams = params;
        key++;
        sessionStorage.setItem("pluginParams", JSON.stringify(pluginParams));
        let hostname = window.location.hostname;

        let REMINDER_URL;
        let NOTES_URL;
        let SOFTPHONE_URL = '/voip-webrtc-MDQ3P8IQ14YWNC/loader';
        let BUNDLE_URL;
        let MESSENGER_URL = "/messenger-service-RFGBSSWE45HT67/dist/cms/chatLoader";

        if (hostname.includes('asaptickets')) {
            REMINDER_URL = "https://reminders.asaptickets.com/";
            BUNDLE_URL = "https://mailapp.asaptickets.com/bundle/dist/mails.bundle.js";
            NOTES_URL = "https://notes.asaptickets.com/";
        } else if (hostname.includes('skyluxtravel')) {
            REMINDER_URL = "https://reminders.skyluxtravel.com/";
            NOTES_URL = "https://notes.skyluxtravel.com/";
            BUNDLE_URL = "https://mailapp.skyluxtravel.com/bundle/dist/mails.bundle.js";
        } else {
            REMINDER_URL = "https://reminders.stage-travel.com/";
            NOTES_URL = "https://notes.stage-travel.com/";
            BUNDLE_URL = "https://mailapp.stage-travel.com/bundle/dist/mails.bundle.js";
        }

        if (pluginParams.commTypes.includes("softphone")) {
            let softphoneUrl = document.createElement('script');
            softphoneUrl.src = SOFTPHONE_URL;
            document.head.appendChild(softphoneUrl);
            softphoneUrl.onload = () => {
                window.dispatchEvent(new CustomEvent('trccPluginLoadedEvent', {
                    detail: { commType: 'softphone' }
                }));
            };
        }

        let chatUrl = document.createElement('script');
        chatUrl.src = MESSENGER_URL;
        document.head.appendChild(chatUrl);
        if (pluginParams.commTypes.includes("chat") || pluginParams.commTypes.includes("facebook") || pluginParams.commTypes.includes("whatsapp")) {
            chatUrl.onload = () => {
                window.dispatchEvent(new CustomEvent('trccPluginLoadedEvent', {
                    detail: { commType: 'chat' }
                }));
            };
        }
        let mailScript = document.createElement('script');
        mailScript.src = BUNDLE_URL;
        document.head.appendChild(mailScript);
        if (pluginParams.commTypes.includes("mail")) {
            mailScript.onload = () => {
                window.dispatchEvent(new CustomEvent('trccPluginLoadedEvent', {
                    detail: { commType: 'mail' }
                }));
            };
        }

        if (pluginParams.commTypes.includes("reminder")) {
            let reminderScript = document.createElement('script');
            reminderScript.src = REMINDER_URL + 'loader.js';
            document.head.appendChild(reminderScript);
            reminderScript.onload = () => {
                if (window.reminderCreateEl) {
                    const modal = document.createElement('div')
                    modal.classList.add('rmnd-display-none')
                    modal.classList.add('reminder-modal-popup')
                    document.body.appendChild(modal);
                    window.reminderCreateEl(modal);
                }

                window.dispatchEvent(new CustomEvent('trccPluginLoadedEvent', {
                    detail: { commType: 'reminder' }
                }));
                let res = loadReminderInTrccPlugin(REMINDER_URL, '');
                if (!res) {
                    loaderTimer = setInterval(loadReminderInTrccPlugin(REMINDER_URL), 50000);
                }
                document.addEventListener('click', function (event) {
                    let cmsContainer = document.getElementsByClassName('cms-layout') ? document.getElementsByClassName('cms-layout')[0] : false;
                    let remindercontainer = document.getElementsByClassName('reminder-modal-popup') ? document.getElementsByClassName('reminder-modal-popup')[0] : false;
                    let reminderDisabled = document.getElementById('reminderdisabled');
                    let trccRoot = document.getElementById('trcc-root');
                    let clickedEvent = true;
                    if (cmsContainer && (cmsContainer == event.target || cmsContainer.contains(event.target))) {
                        clickedEvent = false;
                    }
                    if (trccRoot && (trccRoot == event.target || trccRoot.contains(event.target))) {
                        clickedEvent = false;
                    }
                    if (reminderDisabled && (reminderDisabled == event.target || reminderDisabled.contains(event.target))) { clickedEvent = true; }
                    if (!clickedEvent && remindercontainer && remindercontainer.classList.contains('rmnd-display-block')) {
                        remindercontainer.classList.remove('rmnd-display-block');
                        remindercontainer.classList.add('rmnd-display-none');
                    }
                });
            };
        }

        if (pluginParams.commTypes.includes("notes")) {

            let notesScript = document.createElement('script');
            notesScript.src = NOTES_URL + 'bundle/js/bundle.js';
            let container = document.createElement("div");
            container.setAttribute("id", "notes-app");

            const modal = document.createElement('div');
            modal.classList.add('notes-modal-popup');
            modal.classList.add('notes-display-none');

            modal.appendChild(container);
            document.body.appendChild(modal);
            document.head.appendChild(notesScript);
            let notesParams = {
                sessionKey: pluginParams.sessionKey,
                project: pluginParams.project,
                businessId: pluginParams.objectRelation && pluginParams.objectRelation.length && pluginParams.objectRelation[0].id ? pluginParams.objectRelation[0].id : 0,
                businessName: pluginParams.objectRelation && pluginParams.objectRelation.length && pluginParams.objectRelation[0].name ? pluginParams.objectRelation[0].name : "",
                label: pluginParams.label
            };
            notesScript.onload = () => {
                window.dispatchEvent(new CustomEvent('trccPluginLoadedEvent', {
                    detail: { commType: 'notes' }
                }));
                window.initNotesPlugin(notesParams);
                document.addEventListener('click', function (event) {
                    let cmsContainer = document.getElementsByClassName('cms-layout')[0];
                    let notescontainer = document.getElementsByClassName('notes-modal-popup')[0];
                    let notesDisabled = document.getElementById('notesdisabled');
                    let trccRoot = document.getElementById('trcc-root');
                    let clickedEvent = true;
                    if (cmsContainer && (cmsContainer == event.target || cmsContainer.contains(event.target))) {
                        clickedEvent = false;
                    }
                    if (trccRoot && (trccRoot == event.target || trccRoot.contains(event.target))) {
                        clickedEvent = false;
                    }
                    if (notesDisabled && (notesDisabled == event.target || notesDisabled.contains(event.target))) { clickedEvent = true; }
                    if (!clickedEvent && notescontainer.classList.contains('notes-display-block')) {
                        notescontainer.classList.remove('notes-display-block');
                        notescontainer.classList.add('notes-display-none');
                    }
                });
            };
        }
    }
}
ReactDOM.render(
    // <Sentry.ErrorBoundary fallback={"An error has occurred"}>
    <Provider store={store}>
        <App key={key} />
    </Provider>,
    // </Sentry.ErrorBoundary>,
    document.getElementById("trcc-root"));

// If you want your app to work offline and load faster, you can change
// unregister() to register() below. Note this comes with some pitfalls.
// Learn more about service workers: https://bit.ly/CRA-PWA
serviceWorker.unregister();