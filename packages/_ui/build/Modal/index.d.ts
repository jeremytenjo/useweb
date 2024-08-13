/// <reference types="react" />
import { type BoxProps } from '@mui/material/Box';
import { type BackdropProps } from '@mui/material/Backdrop';
export type ModalProps = {
    open: boolean | undefined;
    onClose: any | undefined;
    children: any;
    backdropProps?: Partial<BackdropProps>;
    wrapperSx?: BoxProps['sx'];
    sx?: BoxProps['sx'];
};
export default function Modal({ open, onClose, children, backdropProps, wrapperSx, sx, ...rest }: ModalProps): JSX.Element;
