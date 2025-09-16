import { createStore, applyMiddleware } from 'redux';
import thunk from 'redux-thunk';
import rootReducer from '../reducers';

export default function configureStore(initialState:
  {
    UserReducer?:
    {
      pending: boolean;
      error: any;
      isLoading: boolean;
      listLoader: boolean
      hasErrored: boolean
      mailBoxData: never[]
      messageDataByThread: never[]
      settingsData: never[]
      dashboardData: never[]
      gmailCount: {}
      gmailCountError: {}
      emailByUid: {}
      emailByUidError: {}
      emailByUrl: {}
      emailByUrlError: {}
      threadsGroupCount: {}
    } | {
      pending: boolean
      mailBoxData: any
      isLoading: boolean
      listLoader: boolean
      hasErrored: boolean
      messageDataByThread: never[]
      settingsData: never[]
      dashboardData: never[]
      gmailCount: {}
      gmailCountError: {}
      emailByUid: {}
      emailByUidError: {}
      emailByUrl: {}
      emailByUrlError: {}
      threadsGroupCount: {}
      error: {}
    } | {
      pending: boolean
      messageDataByThread: any
      isLoading: boolean
      listLoader: boolean
      hasErrored: boolean
      mailBoxData: never[]
      settingsData: never[]
      dashboardData: never[]
      gmailCount: {}
      gmailCountError: {}
      emailByUid: {}
      emailByUidError: {}
      emailByUrl: {}
      emailByUrlError: {}
      threadsGroupCount: {}
      error: {}
    } | {
      pending: boolean
      threadMessageIdData: any
      isLoading: boolean
      listLoader: boolean
      hasErrored: boolean
      mailBoxData: never[]
      messageDataByThread: never[]
      settingsData: never[]
      dashboardData: never[]
      gmailCount: {}
      gmailCountError: {}
      emailByUid: {}
      emailByUidError: {}
      emailByUrl: {}
      emailByUrlError: {}
      threadsGroupCount: {}
      error: {}
    } | {
      pending: boolean
      settingsData: any
      isLoading: boolean
      listLoader: boolean
      hasErrored: boolean
      mailBoxData: never[]
      messageDataByThread: never[]
      dashboardData: never[]
      gmailCount: {}
      gmailCountError: {}
      emailByUid: {}
      emailByUidError: {}
      emailByUrl: {}
      emailByUrlError: {}
      threadsGroupCount: {}
      error: {}
    } | {
      pending: boolean
      dashboardData: any
      isLoading: boolean
      listLoader: boolean
      hasErrored: boolean
      mailBoxData: never[]
      messageDataByThread: never[]
      settingsData: never[]
      gmailCount: {}
      gmailCountError: {}
      emailByUid: {}
      emailByUidError: {}
      emailByUrl: {}
      emailByUrlError: {}
      threadsGroupCount: {}
      error: {}
    } | {
      pending: boolean
      gmailCount: any
      isLoading: boolean
      listLoader: boolean
      hasErrored: boolean
      mailBoxData: never[]
      messageDataByThread: never[]
      settingsData: never[]
      dashboardData: never[]
      gmailCountError: {}
      emailByUid: {}
      emailByUidError: {}
      emailByUrl: {}
      emailByUrlError: {}
      threadsGroupCount: {}
      error: {}
    } | {
      pending: boolean
      gmailCountError: any
      isLoading: boolean
      listLoader: boolean
      hasErrored: boolean
      mailBoxData: never[]
      messageDataByThread: never[]
      settingsData: never[]
      dashboardData: never[]
      gmailCount: {}
      emailByUid: {}
      emailByUidError: {}
      emailByUrl: {}
      emailByUrlError: {}
      threadsGroupCount: {}
      error: {}
    } | {
      pending: boolean
      emailByUid: any
      isLoading: boolean
      listLoader: boolean
      hasErrored: boolean
      mailBoxData: never[]
      messageDataByThread: never[]
      settingsData: never[]
      dashboardData: never[]
      gmailCount: {}
      gmailCountError: {}
      emailByUidError: {}
      emailByUrl: {}
      emailByUrlError: {}
      threadsGroupCount: {}
      error: {}
    } | {
      pending: boolean
      emailByUidError: any
      isLoading: boolean
      listLoader: boolean
      hasErrored: boolean
      mailBoxData: never[]
      messageDataByThread: never[]
      settingsData: never[]
      dashboardData: never[]
      gmailCount: {}
      gmailCountError: {}
      emailByUid: {}
      emailByUrl: {}
      emailByUrlError: {}
      threadsGroupCount: {}
      error: {}
    } | {
      pending: boolean
      emailByUrl: any
      isLoading: boolean
      listLoader: boolean
      hasErrored: boolean
      mailBoxData: never[]
      messageDataByThread: never[]
      settingsData: never[]
      dashboardData: never[]
      gmailCount: {}
      gmailCountError: {}
      emailByUid: {}
      emailByUidError: {}
      emailByUrlError: {}
      threadsGroupCount: {}
      error: {}
    } | {
      pending: boolean
      emailByUrlError: any
      isLoading: boolean
      listLoader: boolean
      hasErrored: boolean
      mailBoxData: never[]
      messageDataByThread: never[]
      settingsData: never[]
      dashboardData: never[]
      gmailCount: {}
      gmailCountError: {}
      emailByUid: {}
      emailByUidError: {}
      emailByUrl: {}
      threadsGroupCount: {}
      error: {}
    } | {
      pending: boolean
      threadsGroupCount: any
      isLoading: boolean
      listLoader: boolean
      hasErrored: boolean
      mailBoxData: never[]
      messageDataByThread: never[]
      settingsData: never[]
      dashboardData: never[]
      gmailCount: {}
      gmailCountError: {}
      emailByUid: {}
      emailByUidError: {}
      emailByUrl: {}
      emailByUrlError: {}
      error: {}
    } | undefined
  } | undefined) {
  return createStore(rootReducer, initialState, applyMiddleware(thunk));
}
