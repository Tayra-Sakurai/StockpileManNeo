import PasswordIcon from "@mui/icons-material/Password";
import Button from "@mui/material/Button";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import { useState } from "react";
import { Form } from "react-router";

export default function ResetPassword() {
  const [password, setPassword] = useState<string>('');
  const [psConfirm, setPsConfirm] = useState<string>('');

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
          パスワードを変更
        </Typography>
        <Form
          method="post"
          onSubmit={event => {
            if (psConfirm != password)
              event.preventDefault();
          }}
        >
          <Stack spacing={2}>
            <TextField
              label="新しいパスワード"
              placeholder="新しいパスワード"
              helperText="できるだけ強力なパスワードを使用してください。"
              name="newpass"
              required
              value={password}
              onChange={event => setPassword(event.target.value)}
              fullWidth
              variant="standard"
              margin="normal"
              autoComplete="new-password"
            />
            <TextField
              error={psConfirm == password}
              label="パスワードを確認"
              placeholder="パスワードを確認"
              margin="normal"
              variant="standard"
              required
              value={psConfirm}
              fullWidth
              onChange={event => setPsConfirm(event.target.value)}
              autoComplete="off"
              onPaste={event => event.preventDefault()}
            />
            <Button
              fullWidth
              color="primary"
              variant="contained"
              type="submit"
              disabled={psConfirm != password}
              startIcon={<PasswordIcon />}
            >
              変更
            </Button>
          </Stack>
        </Form>
      </CardContent>
    </Card>
  );
}