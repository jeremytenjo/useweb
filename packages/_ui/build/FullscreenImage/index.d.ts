/// <reference types="react" />
import type { BoxProps } from '@useweb/ui/Box';
import type { ImageProps } from '@useweb/ui/Image';
export type FullscreenImageProps = {
    src: string;
    open: boolean;
    onClose: () => void;
    sx?: BoxProps['sx'];
    imageProps?: Partial<ImageProps>;
};
export default function FullscreenImage(props: FullscreenImageProps): JSX.Element;
