import React from "react";
import MuiMenuItem, {
  type MenuItemProps as MuiMenuItemProps,
} from "@mui/material/MenuItem";

export type MenuItemProps = MuiMenuItemProps;

/**
 * [API](https://mui.com/material-ui/api/MenuItem/)
 *
 * [Demo](https://mui.com/material-ui/react-MenuItem/)
 *
 * @example
 * <MenuItem open={open} onClose={closeMenuItem}>Hello</MenuItem>
 */
export default function MenuItem(props: MenuItemProps) {
  return <MuiMenuItem {...props} />;
}
