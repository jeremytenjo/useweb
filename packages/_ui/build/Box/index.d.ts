/// <reference types="react" />
import { type BoxProps as MuiBoxProps } from '@mui/material/Box';
export type BoxProps = MuiBoxProps & {
    href?: string;
    required?: boolean;
    type?: HTMLInputElement['type'];
};
/**
 * [API](https://mui.com/material-ui/api/button/)
 *
 * [Demo](https://mui.com/material-ui/react-button/)
 *
 * @example
 * <Box>Hello</Box>
 */
export default function Box(props: BoxProps): JSX.Element;
