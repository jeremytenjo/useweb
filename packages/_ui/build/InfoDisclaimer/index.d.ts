import type { DisclaimerProps } from '@useweb/ui/Disclaimer';
export type InfoDisclaimerProps = {
    id: string;
    disclaimer: any;
    disclaimerSx?: DisclaimerProps['sx'];
    triggerSx?: DisclaimerProps['sx'];
    sx?: DisclaimerProps['sx'];
};
export default function InfoDisclaimer(props: InfoDisclaimerProps): JSX.Element;
