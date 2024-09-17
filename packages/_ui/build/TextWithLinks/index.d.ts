/// <reference types="react" />
import { type BoxProps } from '@useweb/ui/Box';
export type TextWithLinksProps = {
    content: (Partial<TextWithLinksTextSchema> & Partial<TextWithLinksLinkSchema>)[];
    sx?: BoxProps['sx'];
    textSx?: BoxProps['sx'];
    linkSx?: BoxProps['sx'];
};
/**
 * @example
 * <TextWithLinks />
 */
export default function TextWithLinks(props: TextWithLinksProps): JSX.Element;
type TextWithLinksTextSchema = {
    text: {
        text: string;
    };
};
type TextWithLinksLinkSchema = {
    link: {
        href: string;
        text: string;
    };
};
export {};
