/// <reference types="react" />
import { type BoxProps } from '@useweb/ui/Box';
import { type MenuProps } from '@useweb/ui/Menu';
export type ProfilePhotoMenuProps = {
    photoUrl: string | null | undefined;
    alt: string | undefined;
    items: MenuProps['items'];
    triggerSx?: BoxProps['sx'];
};
/**
 * @example
 * <ProfilePhotoMenu />
 */
export default function ProfilePhotoMenu(props: ProfilePhotoMenuProps): JSX.Element;
