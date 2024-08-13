/// <reference types="react" />
import { type BoxProps } from '@mui/material/Box';
export type GoogleAdUnitProps = {
    ['data-id']: string;
    isProd: boolean;
    dataAdClient: string;
    dataAdFormat: string;
    dataAdLayoutKey?: string;
    dataAdSlot: string;
    dataFullWidthResponsive?: string;
    sx?: BoxProps['sx'];
};
declare global {
    interface Window {
        adsbygoogle: any;
    }
}
export default function GoogleAdUnit(props: GoogleAdUnitProps): JSX.Element;
