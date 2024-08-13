import { type BoxProps } from '@mui/material/Box';
import { type SkeletonProps as SkeletonRawProps } from './components/Skeleton';
export type SkeletonProps = {
    loading: boolean | undefined;
    children: any;
    'data-id'?: string;
    hideWhenLoading?: boolean;
    wrapperSx?: BoxProps['sx'];
    sx?: BoxProps['sx'];
} & SkeletonRawProps;
export default function Skeleton(defaultProps: SkeletonProps): any;
