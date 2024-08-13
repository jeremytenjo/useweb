/// <reference types="react" />
import { type BoxProps } from '@useweb/ui/Box';
export type CopyButtonProps = {
    text: string;
    children: any;
    onCopy?: () => any;
    sx?: BoxProps['sx'];
};
export default function CopyButton(props: CopyButtonProps): JSX.Element;
export declare function isClipboardApiAvailableInThisDevice(): boolean;
