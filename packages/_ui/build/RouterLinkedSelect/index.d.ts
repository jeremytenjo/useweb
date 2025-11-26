/// <reference types="react" />
import type { BoxProps } from '@useweb/ui/Box';
export type RouterLinkedSelectProps = {
    label: string;
    options: {
        label: string;
        value: string;
    }[];
    controlledValue?: string | number;
    defaultValue: () => string;
    onChange: (props: {
        value: any;
    }) => any;
    onRouteChange?: (props: {
        url: string;
    }) => any;
    queryParamName?: string;
    sx?: BoxProps['sx'];
};
/**
 * @example
 * <RouterLinkedSelect />
 */
export default function RouterLinkedSelect(defaultProps: RouterLinkedSelectProps): JSX.Element;
