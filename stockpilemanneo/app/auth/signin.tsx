import LoginIcon from "@mui/icons-material/Login";
import Alert from "@mui/material/Alert";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Divider from "@mui/material/Divider";
import Link from "@mui/material/Link";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import { Form, Link as RouterLink } from "react-router";

type SignInProps = {
  error?: string;
};

export default function SignIn({
  error
}: SignInProps) {
  return (
    <Card
      sx={{
        maxWidth: '500px',
        m: 'auto',
      }}
    >
      <CardContent>
        <Typography variant="h5" component="h5">
          StockpileMan&nbsp;neo
        </Typography>
        <Typography variant="h4" component="h4">
          サインイン
        </Typography>
        <Divider />
        <Form method="post">
          <Stack spacing={2}>
            {error && <Alert severity="error">{error}</Alert>}
            <TextField
              error={Boolean(error)}
              name="email"
              fullWidth
              variant="standard"
              label="メールアドレス"
              type="email"
              required
              margin="normal"
              placeholder="user@example.com"
              helperText="アカウントに登録されたメールアドレスを入力してください。"
              autoComplete="email"
            />
            <TextField
              error={Boolean(error)}
              name="pass"
              fullWidth
              variant="standard"
              type="password"
              required
              label="パスワード"
              margin="normal"
              placeholder="パスワードを入力"
              autoComplete="current-password"
            />
            <Button
              type="submit"
              color="success"
              variant="contained"
              fullWidth
              startIcon={<LoginIcon />}
            >
              サインイン
            </Button>
            <Divider variant="middle">または</Divider>
            <Box
              sx={{
                mr: 'auto',
                ml: 'auto',
              }}
            >
              <Typography variant="body1">
                パスワードを忘れた場合は<Link component={RouterLink} to="/auth/forgot_password">こちら</Link>。
              </Typography>
            </Box>
            <Typography
              component="div"
              variant="body1"
              align="center"
            >
              <Link component={RouterLink} to="/auth/signup">新規登録</Link>
            </Typography>
          </Stack>
        </Form>
      </CardContent>
    </Card>
  );
}