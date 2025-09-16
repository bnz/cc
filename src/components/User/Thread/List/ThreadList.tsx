import React from "react"
import { ThreadTable } from "../Table/ThreadTable"
import "./ThreadList.scss"
import { ThreadListProps } from "../typedefs"

export function ThreadList({
    threads,
    showUnreadMessages,
    getByThreadMessageId,
    messageDataByThread,
    threadMessageIdData,
    commType,
}: ThreadListProps) {
    return (
        <div className="trcc-plugin-mail-container">
            <div className="search-bar">
                <div className="form-group search-box">
                    <span className="fa fa-search form-control-feedback"></span>
                    <input type="text" className="form-control" placeholder="Type to search" />
                </div>
            </div>
            <ThreadTable
                threads={threads}
                showUnreadMessages={showUnreadMessages}
                getByThreadMessageId={getByThreadMessageId}
                messageDataByThread={messageDataByThread}
                threadMessageIdData={threadMessageIdData}
                commType={commType}
            />
        </div>
    )
}
