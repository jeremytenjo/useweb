/// <reference types="react" />
import { type BoxProps } from '@useweb/ui/Box';
import { type SvgIconProps } from '@mui/material/SvgIcon';
export type BreadcrumbsProps = {
    links: {
        label: string;
        url: string;
    }[];
    sx?: BoxProps['sx'];
    separatorProps?: SeparatorIconProps;
};
export default function Breadcrumbs(defaultProps: BreadcrumbsProps): JSX.Element;
type SeparatorIconProps = SvgIconProps & {
    size?: string;
};
export {};
