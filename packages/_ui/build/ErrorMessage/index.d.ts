/// <reference types="react" />
import { type AlertProps } from '@useweb/ui/Alert';
export type ErrorMessageProps = {
    error: any;
    message?: string | Error | null;
    sx?: AlertProps['sx'];
    textSx?: AlertProps['sx'];
    disableLog?: boolean;
    onError?: (props: {
        error: any;
        errorMessage: string;
    }) => any;
    metadata?: object;
};
export default function ErrorMessage(props: ErrorMessageProps): JSX.Element;
