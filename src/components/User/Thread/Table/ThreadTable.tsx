import { Fragment } from "react"
import Table from "@mui/material/Table"
import TableBody from "@mui/material/TableBody"
import TableCell from "@mui/material/TableCell"
import TableContainer from "@mui/material/TableContainer"
import TableHead from "@mui/material/TableHead"
import TableRow from "@mui/material/TableRow"
import Paper from "@mui/material/Paper"
import { ThreadTableProps } from "../typedefs"
import { DataTable } from "./DataTable"


export function ThreadTable({
    threads,
    getByThreadMessageId,
    messageDataByThread,
    threadMessageIdData,
    commType,
    showUnreadMessages,
}: ThreadTableProps) {
    const gmailArr = [...new Set(threads)]
    return (
        <Fragment>
            <TableContainer component={Paper}>
                <Table aria-label="collapsible table">
                    <TableHead>
                        <TableRow>
                            <TableCell style={{ width: "110px" }}>Comm. type</TableCell>
                            <TableCell style={{ width: "160px" }}>Agent</TableCell>
                            <TableCell style={{ width: "160px" }}>Client</TableCell>
                            <TableCell>Subject</TableCell>
                            <TableCell></TableCell>
                            <TableCell></TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody className="table-body">
                        {gmailArr.length === 0 && (
                            <TableRow>
                                <TableCell colSpan={6}>No Entries Found.</TableCell>
                            </TableRow>
                        )}
                        {gmailArr.length > 0 && gmailArr.map(function (row: any) {
                            return (
                                <DataTable
                                    key={row.id}
                                    row={row}
                                    commType={commType}
                                    getByThreadMessageId={getByThreadMessageId}
                                    showUnreadMessages={showUnreadMessages}
                                    threadMessageIdData={threadMessageIdData}
                                    messageDataByThread={messageDataByThread}
                                />
                            )
                        })}
                    </TableBody>
                </Table>
            </TableContainer>
        </Fragment>
    )
}
