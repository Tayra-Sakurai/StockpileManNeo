import HomeIcon from "@mui/icons-material/Home";
import BottomNavigation from "@mui/material/BottomNavigation";
import BottomNavigationAction from "@mui/material/BottomNavigationAction";
import type { OverridableComponent } from "@mui/material/OverridableComponent";
import type { SvgIconProps, SvgIconTypeMap } from "@mui/material/SvgIcon";
import type React from "react";
import { useEffect, useState } from "react";
import { Link, useLocation, type To } from "react-router";

type FooterLink = {
  path: To;
  label: string;
  icon: React.ReactElement<SvgIconProps, OverridableComponent<SvgIconTypeMap<{}, "svg">> & {
    muiName: string;
  }>;
  pattern: RegExp;
}

const footerLinks: FooterLink[] = [
  {
    path: '/',
    label: 'ホーム',
    icon: <HomeIcon />,
    pattern: /^\/.*$/,
  },
]

export default function AppFooter() {
  const pageLocation = useLocation();

  const [value, setValue] = useState<number>(0);

  useEffect(() => {
    const func = async () => {
      const idx = footerLinks.findIndex(({ pattern }) => pattern.test(pageLocation.pathname));
      setValue(idx);
    };

    func();
  }, [pageLocation]);

  return (
    <BottomNavigation
      value={value}
      sx={{
        display: {
          xs: 'block',
          md: 'none',
        },
        position: 'sticky',
        bottom: 0,
        left: 0,
        right: 0,
      }}
    >
      {footerLinks.map(({ label, icon, path }) => (
        <BottomNavigationAction
          component={Link}
          to={path}
          label={label}
          icon={icon}
        />
      ))}
    </BottomNavigation>
  );
}