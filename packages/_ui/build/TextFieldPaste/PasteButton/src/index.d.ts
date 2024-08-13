/// <reference types="react" />
import { type ButtonProps } from '@mui/material/Button';
export type PasteButtonProps = {
    text?: string;
    onPaste: (clipboardData: {
        clipboardData: any;
    }) => any;
    onError?: (error: any) => any;
    sx?: ButtonProps['sx'];
};
export default function PasteButton({ onPaste, onError, text, sx, }: PasteButtonProps): JSX.Element;
export declare function isClipboardApiAvailableInThisDevice(): boolean;
