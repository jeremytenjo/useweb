import React from "react";
import MuiMenu, { type MenuProps as MuiMenuProps } from "@mui/material/Menu";

export type MenuProps = MuiMenuProps;

/**
 * [API](https://mui.com/material-ui/api/Menu/)
 *
 * [Demo](https://mui.com/material-ui/react-Menu/)
 *
 * @example
 * <Menu open={open} onClose={closeMenu}>Hello</Menu>
 */
export default function Menu(props: MenuProps) {
  return <MuiMenu {...props} />;
}
