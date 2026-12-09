import Link from "@mui/material/Link";
import TableCell from "@mui/material/TableCell";
import TableRow from "@mui/material/TableRow";
import type { ReactNode } from "react";
import { Link as RouterLink, type To } from "react-router";

export type DetailData = {
  label: string;
  to?: To | null;
  value: ReactNode;
}

export type DetailRowProps = DetailData;

export default function DetailRow({
  label,
  to,
  value
}: DetailRowProps) {
  return (
    <TableRow>
      <TableCell component="th" scope="row">{label}</TableCell>
      <TableCell>
        {to ?
          <Link
            component={RouterLink}
            to={to}
            color="inherit"
          >
            {value}
          </Link> :
          value
        }
      </TableCell>
    </TableRow>
  );
}