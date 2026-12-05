import { type RouteConfig, index, layout, route } from "@react-router/dev/routes";

export default [
  layout('./app_containers/layout-app.tsx', [
    index('./routes/home.tsx'),
  ]),
  route('/auth', './app_containers/layout-auth.tsx', [
    route('signin', './routes/auth/signin.tsx'),
    route('signup', './routes/auth/signup.tsx'),
    route('forgot_password', './routes/auth/forgot_password.tsx'),
    route('reset_password', './routes/auth/password_reset.tsx'),
    route('complete', './routes/auth/complete.tsx'),
    route('logout', './routes/auth/logout.tsx'),
  ]),
] satisfies RouteConfig;
