/// <reference types="react" />
import type { BoxProps } from '@useweb/ui/Box';
import type { EmblaOptionsType, EmblaPluginType } from 'embla-carousel';
export type CarouselProps = {
    id: string;
    slides: any[];
    gap?: Omit<BoxProps['gap'], 'number'>;
    emblaOptions?: EmblaOptionsType;
    plugins?: EmblaPluginType[];
    sx?: BoxProps['sx'];
    navButtonsSx?: BoxProps['sx'];
    hideNavButtons?: boolean;
    slideVariant?: 'fullWidth' | 'centered';
    maxWidth?: BoxProps['maxWidth'];
    enableCornerShadows?: boolean;
    reduceNavButtonDistance?: number;
    thumbnails?: {
        thumbnails: any[];
        sx?: BoxProps['sx'];
        thumbnailSx?: BoxProps['sx'];
        position?: 'bottom' | 'left';
        hideThumbnailPreviews?: boolean;
    };
    loading?: boolean;
    customSlideWidth?: (string | undefined)[];
};
/**
 * A carousel component that uses the Embla Carousel library.
 * @see [Docs](https://www.embla-carousel.com/api/options/)
 */
export default function Carousel(defaultProps: CarouselProps): JSX.Element;
export declare const CarouselNavigationButton: (props: {
    ['data-id']: string;
    onClick: () => any;
    sx?: BoxProps['sx'];
    backgroundColor?: string;
    foregroundColor?: string;
}) => JSX.Element;
