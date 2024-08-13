import { type ReactNode } from 'react';
import { type TypographyProps } from '@mui/material/Typography';
export type TextProps = {
    text: string | ReactNode;
    tag?: 'span' | 'p' | 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'pre';
} & TypographyProps;
/**
 * @example
 * <Text text='hello' />
 */
export default function Text({ text, tag, variant, ...props }: TextProps): JSX.Element;
