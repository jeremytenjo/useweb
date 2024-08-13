/// <reference types="react" />
import type { BoxProps } from '@useweb/ui/Box';
export type AccordionProps = {
    header: {
        component: any;
        sx?: BoxProps['sx'];
    };
    content: {
        component: any;
        sx?: BoxProps['sx'];
    };
    sx?: BoxProps['sx'];
};
/**
 * @example
 * <Accordion header={{component: 'header'}} content={{component: 'content'}}  />
 */
export default function Accordion(defaultProps: AccordionProps): JSX.Element;
