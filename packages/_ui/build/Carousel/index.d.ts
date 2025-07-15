/// <reference types="react" />
import type { BoxProps } from '@useweb/ui/Box';
import type { EmblaOptionsType, EmblaPluginType } from 'embla-carousel';
export type CarouselProps = {
    slides: any[];
    gap?: Omit<BoxProps['gap'], 'number'>;
    slideWidth?: Omit<BoxProps['width'], 'number'>;
    emblaOptions?: EmblaOptionsType;
    plugins?: EmblaPluginType[];
    sx?: BoxProps['sx'];
    hideNavButtons?: boolean;
    slideVariant?: 'fullWidth' | 'centered';
};
/**
 * A carousel component that uses the Embla Carousel library.
 * @see [Docs](https://www.embla-carousel.com/api/options/)
 */
export default function Carousel(props: CarouselProps): JSX.Element;
