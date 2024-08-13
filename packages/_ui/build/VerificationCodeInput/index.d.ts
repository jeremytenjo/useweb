/// <reference types="react" />
import { type BoxProps } from '@useweb/ui/Box';
export type VerificationCodeInputProps = {
    sx?: BoxProps['sx'];
    type?: 'text' | 'number';
    onChange?: (val: string) => void;
    onComplete?: (val: string) => void;
    fields?: number;
    loading?: boolean;
    title?: string;
    fieldWidth?: number;
    fieldHeight?: number;
    autoFocus?: boolean;
    values?: string[];
    disabled?: boolean;
    required?: boolean;
    placeholder?: string[];
};
export default function VerificationCodeInput(defaultProps: VerificationCodeInputProps): JSX.Element;
