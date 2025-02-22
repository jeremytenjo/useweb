/// <reference types="react" />
import { type DialogProps as MuiDialogProps } from '@mui/material/Dialog';
export type DialogProps = {
    open: MuiDialogProps['open'];
    onClose: MuiDialogProps['onClose'];
    children: MuiDialogProps['children'];
    muiDialogProps?: Omit<MuiDialogProps, 'open' | 'onClose'>;
    sx?: MuiDialogProps['sx'];
    childrenSx?: MuiDialogProps['sx'];
    wrapperSx?: MuiDialogProps['sx'];
    title?: string;
    headerSx?: MuiDialogProps['sx'];
    ctasSx?: MuiDialogProps['sx'];
    ctas?: any;
    ctasPrefix?: any;
    addWrapper?: boolean;
    hideXIcon?: boolean;
    resetStyles?: boolean;
};
/**
 * [API](https://mui.com/material-ui/api/Dialog/)
 *
 * [Demo](https://mui.com/material-ui/react-Dialog/)
 *
 * @example
 * <Dialog open={open} onClose={closeDialog}>Hello</Dialog>
 */
export default function Dialog(props: DialogProps): JSX.Element;
