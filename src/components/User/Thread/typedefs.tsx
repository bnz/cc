
type MessageData = {
  threadMessageId: string
  senderName: string
  subject: string
  html?: string
  addTime: string
  snippet: string
  participants?: { name: string; type: string }[]
}

type MessageDataByThread = {
  messages: MessageData[]
  additionalThreadMessageData: Record<string, any>
}

type ThreadMessageIdData = {
  threadMessage?: MessageData
}

type RowData = {
  id: string
  clientName: string
  subject: string
  updateTime: string
  caption: string
  unread: boolean
}

export type DataTableProps = {
  row: RowData
  commType: string
  messageDataByThread: MessageDataByThread
  threadMessageIdData: ThreadMessageIdData
  showUnreadMessages(row: RowData, open: boolean): void
  getByThreadMessageId(threadMessageId: string): void
}


export type Thread = {
  id: string
  clientName: string
  subject: string
  updateTime: string
  caption: string
  unread: boolean
}

export type ThreadTableProps = {
  threads: Thread[]
  showUnreadMessages(row: any, open: boolean): void
  getByThreadMessageId(threadMessageId: string): void
  commType: string
  messageDataByThread: MessageDataByThread
  threadMessageIdData: ThreadMessageIdData
}


export type RadioButtonProps = {
  id: string
  name: string
  radioName: string
}

export type LeftSideBarProps = {
  clientList: { id: number, name: string }[]
  requestList: { id: string, name: string }[]
  sourceList: { id: string, name: string }[]
  directionInOut: { id: string, name: string, radioName: string }[]
  directionIntExt: { id: string, name: string, radioName: string }[]
  handleChangeSource(event: React.ChangeEvent<HTMLInputElement>): void
}

export type ThreadListProps = {
  threads: Thread[]
  commType: string
  messageDataByThread: any
  threadMessageIdData: any
  showUnreadMessages: (row: any, open: boolean) => void
  getByThreadMessageId: (threadMessageId: string) => void
}