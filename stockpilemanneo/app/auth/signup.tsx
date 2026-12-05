import AppRegistrationIcon from "@mui/icons-material/AppRegistration";
import Button from "@mui/material/Button";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Divider from "@mui/material/Divider";
import Link from "@mui/material/Link";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import { Form, Link as RouterLink } from "react-router";

export default function SignUp() {
  return (
    <Card
      sx={{
        maxWidth: '500px',
        m: 'auto',
      }}
    >
      <CardContent>
        <Typography variant="h6" component="h6">
          StockpileMan&nbsp;neo
        </Typography>
        <Typography variant="h4" component="h4">
          サインアップ
        </Typography>
        <Divider />
        <Form method="post">
          <Stack spacing={2}>
            <TextField
              name="display_name"
              required
              fullWidth
              label="表示名"
              autoComplete="nickname"
              placeholder="実名は使用しないでください。"
              helperText="本名や本名が推測できるような表示名を使わないでください。"
              variant="standard"
              margin="normal"
            />
            <TextField
              name="email"
              type="email"
              autoComplete="email"
              fullWidth
              required
              variant="standard"
              margin="normal"
              placeholder="user@example.com"
              helperText="ドメインがsupabase.comのメールを受け取れるようにしてください。"
              label="メールアドレス"
            />
            <TextField
              name="password"
              type="password"
              autoComplete="new-password"
              label="パスワードを設定"
              placeholder="パスワードを設定してください"
              helperText="パスワードはできるだけ強力なものを使いましょう。"
              variant="standard"
              margin="normal"
              required
            />
            <Button
              color="success"
              variant="contained"
              fullWidth
              type="submit"
              startIcon={<AppRegistrationIcon />}
            >
              サインアップ
            </Button>
          </Stack>
        </Form>
        <Divider variant="middle">または</Divider>
        <Typography component="div" align="center">
          アカウントをお持ちの場合、<Link component={RouterLink} to="/auth/signin">サインイン</Link>
        </Typography>
      </CardContent>
    </Card>
  );
}