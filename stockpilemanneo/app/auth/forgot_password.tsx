import PasswordIcon from "@mui/icons-material/Password";
import Button from "@mui/material/Button";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Divider from "@mui/material/Divider";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import { Form } from "react-router";

export default function ForgotPassword() {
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
          パスワードの再設定
        </Typography>
        <Divider />
        <Form method="post">
          <Stack spacing={2}>
            <TextField
              fullWidth
              required
              type="email"
              autoComplete="email"
              variant="standard"
              margin="normal"
              label="メールアドレス"
              placeholder="user@example.com"
              helperText="アカウントに登録されたメールアドレスをご入力ください。"
              name="email"
            />
            <Button
              type="submit"
              fullWidth
              variant="contained"
              color="primary"
              startIcon={<PasswordIcon />}
            >
              パスワード変更用のリンクを送信
            </Button>
          </Stack>
        </Form>
      </CardContent>
    </Card>
  );
}