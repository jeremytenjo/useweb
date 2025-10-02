/// <reference types="react" />
import { type DialogProps as MuiDialogProps } from '@mui/material/Dialog';
import type { SectionHeaderProps } from '@useweb/ui/SectionHeader';
export type DialogProps = {
    open: MuiDialogProps['open'];
    onClose: MuiDialogProps['onClose'];
    children: MuiDialogProps['children'];
    headerProps?: SectionHeaderProps;
    headerWrapperSx?: MuiDialogProps['sx'];
    muiDialogProps?: Omit<MuiDialogProps, 'open' | 'onClose'>;
    sx?: MuiDialogProps['sx'];
    childrenSx?: MuiDialogProps['sx'];
    wrapperSx?: MuiDialogProps['sx'];
    ctasSx?: MuiDialogProps['sx'];
    ctas?: any;
    ctasPrefix?: any;
    forceTwoColumCtasOnMobile?: boolean;
    addWrapper?: boolean;
    hideXIcon?: boolean;
    resetStyles?: boolean;
    forceShowCloseIcon?: boolean;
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
