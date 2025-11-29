/// <reference types="react" />
import type { BoxProps } from '@useweb/ui/Box';
import { type ButtonProps as MuiButtonProps } from '@mui/material/Button';
export type ButtonProps = MuiButtonProps & {
    name: string;
    component?: any;
    loading?: boolean;
    spinnerColor?: string;
};
/**
 * [API](https://mui.com/material-ui/api/button/)
 *
 * [Demo](https://mui.com/material-ui/react-button/)
 *
 * @example
 * <Button>Hello</Button>
 */
export default function Button(defaultProps: ButtonProps): JSX.Element;
export declare const ButtonSpinner: (props: {
    color: string;
    variant: any;
    sx?: BoxProps['sx'];
}) => JSX.Element;
