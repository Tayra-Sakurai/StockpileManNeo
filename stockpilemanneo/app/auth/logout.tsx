import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Divider from "@mui/material/Divider";
import Link from "@mui/material/Link";
import Typography from "@mui/material/Typography";
import { Link as RouterLink } from "react-router";

export default function Logout() {
  return (
    <Card
      sx={{
        m: 'auto',
        maxWidth: '500px',
      }}
    >
      <CardContent>
        <Typography variant="h5" component="h5">
          StockpileMan&nbsp;neo
        </Typography>
        <Typography variant="h4" component="h4">
          サインアウト
        </Typography>
        <Divider />
        <Typography component="div">
          サインアウトしました。しばらくたってリダイレクトされない場合は<Link component={RouterLink} to="/auth/signin" title="サインインページ">こちら</Link>をクリックしてください。
        </Typography>
      </CardContent>
    </Card>
  )
}