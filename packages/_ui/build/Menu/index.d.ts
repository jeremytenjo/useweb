import React from 'react';
import MuiMenu, { type MenuProps as MuiMenuProps } from '@mui/material/Menu';
export type MenuProps = Omit<MuiMenuProps, 'open' | 'onClose' | 'children'> & {
    id: string;
    triggerComponent: React.ReactNode;
    items: React.ReactElement<{
        key: string | number;
        onClick?: (props: {
            clickedItemProps: any;
        }) => any;
    }>[];
    triggerWrapperSx?: MuiMenuProps['sx'];
};
/**
 * [API](https://mui.com/material-ui/api/Menu/)
 *
 * [Demo](https://mui.com/material-ui/react-Menu/)
 *
 * @example
 * <Menu open={open} onClose={closeMenu}>Hello</Menu>
 */
export default function Menu(props: MenuProps): JSX.Element;
export { MuiMenu };
