import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Divider from "@mui/material/Divider";
import Typography from "@mui/material/Typography";

export default function CompleteAuth() {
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
          確認メール
        </Typography>
        <Divider />
        <Typography component="div">
          確認メールを送信しました。メールに記載のリンクをクリックして進めてください。
        </Typography>
      </CardContent>
    </Card>
  )
}