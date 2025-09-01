/// <reference types="react" />
import type { BoxProps } from '@useweb/ui/Box';
import type { ImageProps } from '@useweb/ui/Image';
import { type SvgIconProps } from '@mui/material/SvgIcon';
export type FullscreenImageProps = {
    src: string;
    open: boolean;
    onClose: () => void;
    sx?: BoxProps['sx'];
    imageProps?: Partial<ImageProps>;
    closeIconProps?: SvgIconProps & {
        color: string;
    };
};
export default function FullscreenImage(props: FullscreenImageProps): JSX.Element;
export declare function FullscreenImageCloseIcon(props: SvgIconProps): JSX.Element;
