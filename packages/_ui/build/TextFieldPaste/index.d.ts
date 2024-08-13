/// <reference types="react" />
export type TextFieldPasteProps = {
    onPaste?: (clipboardData: {
        clipboardData: any;
    }) => any;
    name: string;
    placeholder: string;
    required?: string;
    onChange?: (newValue: any) => any;
    onInputClear?: () => any;
    LeftIcon?: any;
    inputProps?: any;
};
export default function TextFieldPaste({ onPaste, required, name, placeholder, onChange, onInputClear, LeftIcon, inputProps, }: TextFieldPasteProps): JSX.Element;
