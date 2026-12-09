import TableContainer from "@mui/material/TableContainer";
import type { DetailData } from "./detail_row"
import Table from "@mui/material/Table";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import TableCell from "@mui/material/TableCell";
import TableBody from "@mui/material/TableBody";
import DetailRow from "./detail_row";

export type DetailTableProps = {
  details: DetailData[];
};

export default function DetailTable({
  details
}: DetailTableProps) {
  return (
    <TableContainer
      sx={{
        width: '100%',
      }}
    >
      <Table size="small" sx={{ width: 'fit-content' }}>
        <TableHead>
          <TableRow>
            <TableCell>項目</TableCell>
            <TableCell>値</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {details.map(dtl => <DetailRow {...dtl} />)}
        </TableBody>
      </Table>
    </TableContainer>
  )
}