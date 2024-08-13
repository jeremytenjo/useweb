import React from 'react';
import { type AlertColor } from '@mui/material/Alert';
type Return = {
    show: (props: ShowProps) => any;
};
type ShowProps = SnackbarProps & {
    autoHideDuration?: number;
    disableAutoHide?: boolean;
    hideOnClick?: boolean;
    anchorOrigin?: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right' | 'top-center' | 'bottom-center';
};
export declare const SnackbarContext: React.Context<Return>;
type SnackbarProviderProps = {
    children: any;
};
export declare const SnackbarProvider: (props: SnackbarProviderProps) => JSX.Element;
declare const useSnackbar: () => Return;
export default useSnackbar;
type SnackbarProps = {
    title?: string;
    message?: string;
    hideCloseButton?: boolean;
    ctas?: {
        component: any;
    }[];
    severity?: AlertColor;
    hideSeverity?: boolean;
    onClose?: () => any;
    onClick?: () => any;
};
export declare const Snackbar: (defaultProps: SnackbarProps) => JSX.Element;
