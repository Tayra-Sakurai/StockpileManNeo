import EditIcon from "@mui/icons-material/Edit";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import KeyboardArrowUpIcon from "@mui/icons-material/KeyboardArrowUp";
import Alert from "@mui/material/Alert";
import Collapse from "@mui/material/Collapse";
import IconButton from "@mui/material/IconButton";
import Link from "@mui/material/Link";
import Stack from "@mui/material/Stack";
import TableCell from "@mui/material/TableCell";
import TableRow from "@mui/material/TableRow";
import useMediaQuery from "@mui/material/useMediaQuery";
import { useEffect, useId, useState } from "react";
import { Link as RouterLink } from "react-router";
import type { Database } from "~/types/supabase";
import type { DetailData } from "./detail_row";
import DetailTable from "./detail_table";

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
  const [open, setOpen] = useState<boolean>(false);
  const clpsId = useId();
  const [showMessage, setShowMessage] = useState<boolean>(false);

  useEffect(() => {
    const func = async () => {
      if (itemLife) {
        const life = new Date(itemLife);
        const aMonthLater = new Date();
        aMonthLater.setMonth(aMonthLater.getMonth() + 1);
        aMonthLater.setHours(0);
        aMonthLater.setMinutes(0);
        aMonthLater.setSeconds(0);
        aMonthLater.setMilliseconds(0);

        setShowMessage(life <= aMonthLater);
      }
    };

    func();
  }, [itemLife]);

  const [details, setDetails] = useState<DetailData[]>([]);

  useEffect(() => {
    const f = async () => {
      setDetails([
        {
          label: '大分類',
          to: itemCategory.large_categories.large_large_categories && `/views/large_large_categories/${itemCategory.large_categories.large_large_categories.id}`,
          value: itemCategory.large_categories.large_large_categories?.name,
        },
        {
          label: '小分類',
          to: `/views/large_categories/${itemCategory.large_categories.id}`,
          value: itemCategory.large_categories.name,
        },
        {
          label: '名称',
          to: `/views/small_categories/${itemCategory.id}`,
          value: itemCategory.name,
        },
        {
          label: '保管場所',
          to: `/views/locations/${itemLocation.id}`,
          value: itemLocation.name,
        },
        {
          label: '期限',
          value: itemLife && new Date(itemLife).toLocaleDateString(),
        },
        {
          label: '商品名',
          value: itemName,
        },
      ]);
    };

    f();
  }, [
    itemName,
    itemCategory,
    itemLife,
    itemLocation,
  ]);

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
        <TableRow
          sx={{
            '& > .MuiTableCell-root': {
              borderBottom: 'unset',
            },
          }}
        >
          <TableCell>
            <IconButton
              size="small"
              color="inherit"
              aria-controls={`${clpsId}-collapse`}
              aria-label="Toggle details"
              onClick={() => setOpen(o => !o)}
            >
              {open ? <KeyboardArrowUpIcon /> : <KeyboardArrowDownIcon />}
            </IconButton>
          </TableCell>
          <TableCell align="right">
            {itemId}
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
          <TableCell>
            <Link
              component={RouterLink}
              to={`/views/locations/${itemLocation.id}`}
              color="inherit"
            >
              {itemLocation.name}
            </Link>
          </TableCell>
        </TableRow>
        <TableRow>
          <TableCell
            colSpan={4}
            sx={{
              pb: 0,
              pt: 0,
            }}
          >
            <Collapse
              in={open}
              aria-expanded={open}
              id={`${clpsId}-collapse`}
            >
              <Stack spacing={2}>
                {showMessage ? <Alert severity="warning">期限間近、または過ぎています。</Alert> : null}
                <DetailTable details={details} />
              </Stack>
            </Collapse>
          </TableCell>
        </TableRow>
      </>
    );
}
