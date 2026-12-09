import EditIcon from "@mui/icons-material/Edit";
import IconButton from "@mui/material/IconButton";
import Link from "@mui/material/Link";
import TableCell from "@mui/material/TableCell";
import TableRow from "@mui/material/TableRow";
import useMediaQuery from "@mui/material/useMediaQuery";
import { Link as RouterLink } from "react-router";
import type { Database } from "~/types/supabase";

export type ItemRowProps = {
  itemId: number;
  itemName: string;
  itemLife: string | null;
  itemCategory: Pick<Database["public"]["Tables"]["small_categories"]["Row"], "id" | "name"> & {
    large_categories: Pick<Database["public"]["Tables"]["large_categories"]["Row"], "id" | "name"> & {
      large_large_categories?: Pick<Database["public"]["Tables"]["large_large_categories"]["Row"], "id" | "name"> | null;
    };
  };
  itemLocation: Pick<Database["public"]["Tables"]["locations"]["Row"], "id" | "name">;
};

export default function ItemRow({
  itemId,
  itemName,
  itemLife,
  itemCategory,
  itemLocation
}: ItemRowProps) {
  const isWide = useMediaQuery(theme => theme.breakpoints.up('md'));
  if (isWide)
    return (
      <TableRow>
        <TableCell align="right">{itemId}</TableCell>
        <TableCell>
          {itemCategory.large_categories.large_large_categories && <Link component={RouterLink} to={`/views/large_large_categories/${itemCategory.large_categories.large_large_categories.id}`} color="inherit">{itemCategory.large_categories.large_large_categories.name}</Link>}
        </TableCell>
        <TableCell>
          <Link
            component={RouterLink}
            to={`/views/large_categories/${itemCategory.large_categories.id}`}
            color="inherit"
          >
            {itemCategory.large_categories.name}
          </Link>
        </TableCell>
        <TableCell>
          <Link
            component={RouterLink}
            to={`/views/small_categories/${itemCategory.id}`}
            color="inherit"
          >
            {itemCategory.name}
          </Link>
        </TableCell>
        <TableCell>{itemName}</TableCell>
        <TableCell>
          {itemLife ? new Date(itemLife).toLocaleDateString() : 'なし'}
        </TableCell>
        <TableCell>
          <Link
            component={RouterLink}
            to={`/views/locations/${itemLocation.id}`}
            color="inherit"
          >
            {itemLocation.name}
          </Link>
        </TableCell>
        <TableCell>
          <IconButton
            color="inherit"
            size="small"
            component={RouterLink}
            to={`/edit/item/${itemId}`}
          >
            <EditIcon />
          </IconButton>
        </TableCell>
      </TableRow>
    );

    return (
      <>
        <TableRow>
          <TableCell>
            <IconButton
              size="small"
              color="inherit"
            ></IconButton>
          </TableCell>
          <TableCell align="right">
            {itemId}
          </TableCell>
        </TableRow>
      </>
    );
}
