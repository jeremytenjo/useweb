/// <reference types="react" />
import type { AlertColor as MuiAlertColor } from '@mui/material/Alert';
import { type AlertProps as MuiAlertProps } from '@mui/material/Alert';
import type { AlertTitleProps } from '@mui/material/AlertTitle';
import type { SkeletonProps } from '@useweb/ui/Skeleton';
export type AlertProps = MuiAlertProps & {
    titleProps?: Partial<AlertTitleProps> & {
        loading?: boolean;
    };
    skeletonProps?: Partial<SkeletonProps>;
};
export type AlertColor = MuiAlertColor;
/**
 * [API](https://mui.com/material-ui/api/button/)
 *
 * [Demo](https://mui.com/material-ui/react-button/)
 *
 * @example
 * <Alert>Hello</Alert>
 */
export default function Alert(props: AlertProps): JSX.Element;
