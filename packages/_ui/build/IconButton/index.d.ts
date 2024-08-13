/// <reference types="react" />
import { type IconButtonProps as MuiIconButtonProps } from '@mui/material/IconButton';
export type IconButtonProps = MuiIconButtonProps & {
    name: string;
    component?: string;
};
/**
 * [API](https://mui.com/material-ui/api/button/)
 *
 * [Demo](https://mui.com/material-ui/react-button/)
 *
 * @example
 * <IconButton>Hello</IconButton>
 */
export default function IconButton(props: IconButtonProps): JSX.Element;
