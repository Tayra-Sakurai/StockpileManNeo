import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import HomeIcon from "@mui/icons-material/Home";
import LogoutIcon from "@mui/icons-material/Logout";
import MenuIcon from "@mui/icons-material/Menu";
import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Drawer from "@mui/material/Drawer";
import IconButton from "@mui/material/IconButton";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import type { User } from "@supabase/supabase-js";
import type React from "react";
import { useState } from "react";
import { Link as RouterLink, type To } from "react-router"

type AppBarNavigationLink = {
  path: To;
  label: string;
  icon: React.ReactElement;
};

type AppHeaderLinks = AppBarNavigationLink[];

const links: AppHeaderLinks = [
  {
    path: '/',
    label: 'ホーム',
    icon: <HomeIcon />,
  },
];

type HeaderProps = {
  user?: User;
};

export default function Header({
  user
}: HeaderProps) {
  const [open, setOpen] = useState<boolean>(false);
  const handleDrawer = (state: boolean) => () => setOpen(state);

  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const handleUserMenu: React.MouseEventHandler<HTMLButtonElement> = event => setAnchorEl(event.currentTarget);

  return (
    <>
      <AppBar position="sticky">
        <Toolbar>
          <Typography
            variant="h6"
            component="div"
            sx={{
              display: {
                xs: 'none',
                md: 'flex',
              },
              mr: 2,
              color: 'inherit',
            }}
            onClick={handleDrawer(true)}
          >
            StockpileMan&nbsp;neo
          </Typography>
          <Box
            sx={{
              display: {
                xs: 'none',
                md: 'flex',
              },
              flexGrow: 1,
            }}
          >
            {links.map(({ path, label }) => (
              <Button
                component={RouterLink}
                to={path}
                color="inherit"
                variant="text"
              >
                {label}
              </Button>
            ))}
          </Box>
          <IconButton
            edge="start"
            size="large"
            aria-label="Open Menu"
            aria-controls="menu"
            sx={{
              display: {
                md: 'none',
              },
              mr: 2,
            }}
          >
            <MenuIcon />
          </IconButton>
          <Box
            sx={{
              flexGrow: 1,
              display: {
                xs: 'flex',
                md: 'none',
              },
              mr: 2,
            }}
          >
            <Typography
              variant="h6"
              component="div"
              sx={{
                color: 'inherit',
              }}
            >
              StockpileMan&nbsp;neo
            </Typography>
          </Box>
          {user &&
            <div>
              <IconButton
                edge='end'
                size="large"
                aria-label="User"
                aria-controls="user-menu"
                onClick={handleUserMenu}
                color="inherit"
                aria-haspopup="true"
              >
                <AccountCircleIcon />
              </IconButton>
              <Menu
                open={Boolean(anchorEl)}
                anchorEl={anchorEl}
                keepMounted
                anchorOrigin={{
                  vertical: 'top',
                  horizontal: 'right'
                }}
                transformOrigin={{
                  vertical: 'top',
                  horizontal: 'right',
                }}
                onClose={() => setAnchorEl(null)}
              >
                <MenuItem
                  onClick={() => setAnchorEl(null)}
                >
                  {user.user_metadata.display_name || user.email}
                </MenuItem>
                <MenuItem
                  component={RouterLink}
                  to="/auth/logout"
                >
                  <ListItemIcon>
                    <LogoutIcon />
                  </ListItemIcon>
                  <ListItemText primary="サインアウト" />
                </MenuItem>
              </Menu>
            </div>
          }
        </Toolbar>
      </AppBar>
      <Drawer
        anchor="top"
        id="menu"
        variant="temporary"
        slotProps={{
          root: {
            keepMounted: true,
          },
        }}
        open={open}
        onClose={handleDrawer(false)}
        sx={{
          display: {
            xs: 'block',
            md: 'none',
          },
          zIndex(theme) {
            return theme.zIndex.appBar - 1;
          },
        }}
      >
        <Toolbar />
        <List>
          {links.map(({ path, label, icon }) => (
            <ListItem key={label} disablePadding>
              <ListItemButton
                component={RouterLink}
                to={path}
              >
                <ListItemIcon>
                  {icon}
                </ListItemIcon>
                <ListItemText primary={label} />
              </ListItemButton>
            </ListItem>
          ))}
        </List>
      </Drawer>
    </>
  );
}
