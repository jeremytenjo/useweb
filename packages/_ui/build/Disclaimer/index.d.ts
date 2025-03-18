import React from 'react';
import { type PopperProps } from '@mui/material/Popper';
export type DisclaimerProps = {
    id: string;
    disclaimer: any;
    disclaimerWrapperSx?: PopperProps['sx'];
    trigger: React.ReactElement;
} & Omit<PopperProps, 'open'>;
export default function Disclaimer(defaultProps: DisclaimerProps): React.JSX.Element;
