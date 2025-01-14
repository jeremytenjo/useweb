/// <reference types="react" />
import { type ImageProps as NextImageProps } from 'next/image';
import type { BoxProps } from '@useweb/ui/Box';
import { type SkeletonProps } from '@useweb/ui/Skeleton';
export type ImageProps = Omit<NextImageProps, 'src'> & {
    src: string | undefined;
    'data-id'?: string;
    sx?: BoxProps['sx'];
    wrapperSx?: BoxProps['sx'];
    skeletonProps?: Partial<SkeletonProps>;
    circle?: boolean;
};
export default function Image(props: ImageProps): JSX.Element;
