import { Fragment, useState } from "react"
import Collapse from "@mui/material/Collapse"
import Table from "@mui/material/Table"
import TableBody from "@mui/material/TableBody"
import TableCell from "@mui/material/TableCell"
import TableRow from "@mui/material/TableRow"
import { Row, Col, Button } from "react-bootstrap"
import TextField from "@mui/material/TextField"
import Moment from "react-moment"
import { DataTableProps } from "../typedefs"

export function DataTable({
    row,
    commType,
    messageDataByThread,
    threadMessageIdData,
    showUnreadMessages,
    getByThreadMessageId,
}: DataTableProps) {
    const { id, clientName, subject, updateTime, caption, unread } = row
    const [open, setOpen] = useState(false)
    let messageData: any[] = []

    if (messageDataByThread.messages && messageDataByThread.additionalThreadMessageData) {
        messageDataByThread.messages.forEach((value) => {
            const obj: any = Object.values(messageDataByThread.additionalThreadMessageData).find(function (val: any) {
                return val.threadMessageId === value.threadMessageId
            })
            if (obj && obj.agentId) {
                value.html = obj.html
                value.participants = obj.participants
                value.subject = obj.subject
            }
            messageData.push(value)
        })
    }
    if (threadMessageIdData.threadMessage) {
        let index = messageData.findIndex(
            (val) =>
                val.threadMessageId ===
                threadMessageIdData.threadMessage?.threadMessageId,
        )
        if (index >= 0) {
            messageData[index].html = threadMessageIdData.threadMessage.html
            messageData[index].participants =
                threadMessageIdData.threadMessage.participants
            messageData[index].subject = threadMessageIdData.threadMessage.subject
        }
    }

    const setIcon = (commType: string) => {
        switch (commType) {
            case "mail":
                return "fa fa-envelope"
            case "reminder":
                return "fa fa-bell"
            case "call":
                return "fa fa-phone"
            case "message":
                return "fa fa-commenting"
            case "whatsapp":
                return "fa fa-whatsapp"
            default:
                return ""
        }
    }

    // Hide Row Function
    const openCollapse = (id: string) => {
        let elements = document.getElementsByClassName("child-table-row")
        for (let i = 0; i < elements.length; i++) {
            const element = elements[i] as HTMLElement
            if (element.style.display === "table-row") {
                element.style.display = "none"
            }
        }
        let element = document.getElementById(`${id}child`)
        if (element) {
            element.style.display = "table-row"
        }
        setOpen(!open)
        showUnreadMessages(row, open)
    }

    const getAgentName = () => {
        let agentName = "Janis Derums"
        return agentName
    }

    const getDateTime = (time: string | number | Date) => {
        const dateToFormat = new Date(time)
        return <Moment date={dateToFormat} format="MMM Do, h:mm a" />
    }

    const getNameData = (threadMessageId: any) => {
        const obj: any = Object.values(messageDataByThread.additionalThreadMessageData).find(function (val: any) {
            return val.threadMessageId === threadMessageId
        })
        if (obj && obj.agentId) {
            let participants = obj.participants
            return `${participants[0].name} ${participants[1].type} ${participants[1].name}`
        } else {
            const message: any = Object.values(messageDataByThread.messages).find(function (val: any) {
                return val.threadMessageId === threadMessageId
            })
            return message.senderName
        }
    }

    const getUnreadMessages = () => {
        return (
            <TableRow
                className={"child-table-row " + (unread ? "unread-class": "read-class")}
                id={`${id}child`}
                key={id}
            >
                <TableCell className="empty-cell"></TableCell>
                <TableCell colSpan={5}>
                    <Collapse in={open} timeout="auto" unmountOnExit>
                        <Table className="child-table">
                            <TableBody>
                                {messageData.length > 0 &&
                                    messageData.map((row) => (
                                        <>
                                            <TableRow className="child-row" key={row.threadMessageId}>
                                                <TableCell>
                                                    <Row className="user-details">
                                                        <Col sm={1} className="subject">
                                                            <i className="fa fa-user-circle i-user"></i>
                                                        </Col>
                                                        <Col sm={11}>
                                                            {!row.html && (
                                                                <span className="sender-name" onClick={function () {
                                                                    getByThreadMessageId(row.threadMessageId)
                                                                }}>
                                  {getNameData(row.threadMessageId)}
                                </span>
                                                            )}
                                                            {row.html && (
                                                                <span className="sender-name">
                                  {getNameData(row.threadMessageId)}
                                </span>
                                                            )}
                                                            <br />
                                                            <span>{row.subject ? row.subject: row.snippet}</span>
                                                        </Col>
                                                    </Row>
                                                </TableCell>
                                                <TableCell className="child-row-time">
                                                    {getDateTime(row.addTime)}{" "}
                                                    <i className="fa fa-ellipsis-v"></i>
                                                </TableCell>
                                            </TableRow>
                                            {row.html && (
                                                <TableRow key={id} id={id}>
                                                    <TableCell
                                                        colSpan={6}
                                                        dangerouslySetInnerHTML={{ __html: row.html }}
                                                    />
                                                </TableRow>
                                            )}
                                        </>
                                    ))}
                                {messageData.length > 0 && (
                                    <TableRow className="msg-box">
                                        <TableCell colSpan={6}>
                                            <form noValidate autoComplete="off">
                                                <Row>
                                                    <Col sm={8}>
                                                        <TextField
                                                            id="standard-basic"
                                                            className="text-box"
                                                            label="Your message here"
                                                        />
                                                    </Col>
                                                    <Col sm={3}>
                                                        <Button variant="light">
                                                            <i className="fa fa-share"></i> Quick reply
                                                        </Button>
                                                        &nbsp;
                                                        <Button variant="light">Open in App</Button>
                                                    </Col>
                                                </Row>
                                            </form>
                                        </TableCell>
                                    </TableRow>
                                )}
                            </TableBody>
                        </Table>
                    </Collapse>
                </TableCell>
            </TableRow>
        )
    }

    return (
        <>
            <TableRow
                className={"parent-table-row " + (unread ? "unread-class": "read-class")}
                onClick={() => openCollapse(id)}
            >
                <TableCell>
                    <i className={`${setIcon(commType)} notification-type`}></i>
                </TableCell>
                <TableCell>
                    <Row className="agent">
                        <Col sm={2}>
                            <i className="fa fa-user-circle i-user"></i>
                        </Col>
                        <Col sm={10} className="agent-name">
                            <span>{getAgentName()}</span>
                        </Col>
                    </Row>
                </TableCell>
                <TableCell>{clientName}</TableCell>
                <TableCell className="subject">{subject}</TableCell>
                <TableCell className="caption">{caption}</TableCell>
                <TableCell className="time">
                    {getDateTime(updateTime)} <i className="fa fa-ellipsis-v"></i>
                </TableCell>
            </TableRow>
            {getUnreadMessages()}
        </>
    )
}
