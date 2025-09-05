import { type AvatarProps as MuiAvatarProps } from '@mui/material/Avatar';
import { type ImageProps as NextImageProps } from 'next/image';
import type { SkeletonProps } from '@useweb/ui/Skeleton';
export type AvatarProps = {
    src: string | undefined;
    alt: string | undefined;
    'data-id'?: string;
    sx?: MuiAvatarProps['sx'];
    avatarProps?: Partial<MuiAvatarProps>;
    imgProps?: Partial<NextImageProps>;
    size?: string;
    loading?: boolean;
    skeletonProps?: Partial<SkeletonProps>;
    previewComponent?: any;
};
/**
 * [API](https://mui.com/material-ui/api/avatar/)
 *
 * [Demo](https://mui.com/material-ui/react-avatar/)
 *
 * @example
 * <Avatar />
 */
export default function Avatar(props: AvatarProps): JSX.Element;
