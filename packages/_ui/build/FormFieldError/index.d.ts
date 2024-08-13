/// <reference types="react" />
import type { BoxProps } from '@useweb/ui/Box';
export type FormFieldErrorProps = {
    errorMessage: string | undefined;
    ['data-id']?: string;
    sx?: BoxProps['sx'];
    className?: string;
};
export default function FormFieldError(defaultProps: FormFieldErrorProps): JSX.Element;
