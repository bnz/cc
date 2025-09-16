
export type PluginParams = {
  sessionKey: string
  project: string
  commTypes: string[]
  company?: string
  label: string
  objectRelation: ObjectRelation[]
  source?: string
  mode?: string;
  additionalParam?: {
    reminder?: any
    notes?: any
  }
}

export type ObjectRelation = {
  id: number
  name: string
}

export type ParsedJson = {
  objectRelation: ObjectRelation[]
  project: string
  commTypes: string[]
  sessionKey: string
  label: string
  additionalParam?: {
    notes?: any
  }
}

export type BusinessObject = {
  recipientList: {
    emcId: number[]
    phoneCcsUid?: string[]
    customerId?: number[]
  } | {
    emcId?: number[]
    phoneCcsUid: string[]
    customerId?: number[]
  } | {
    emcId?: number[]
    phoneCcsUid?: string[]
    customerId: number[]
  };
  linkPattern: string
  linkTitle: string
  reference: number
  referenceType: string
  topicType?: string
  additionalParam?: {
    reminder?: any
    notes?: any
  }
}

export type NotesPluginParams = {
  sessionKey: string
  project: string
  businessId: number
  businessName: string
  label: string
  source: string
  additionalParam?: {
    notes?: any
  };
  objectRelation: ObjectRelation[]
}

export type LoadCommAppParam = {
  url: string;
  callbackPayload?: PluginParams | { source: string };
  eventName?: string;
  commType: string | string[];
  scriptLoadCommType?: string;
  payload?: any;
}