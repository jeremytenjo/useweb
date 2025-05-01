import React from 'react';
import { type BoxProps } from '@mui/material/Box';
import { type AutocompleteProps as MuiAutocompleteProps } from '@mui/material/Autocomplete';
import { type TextFieldProps } from '@mui/material/TextField';
export type AutocompleteProps<DataSchema extends {
    id: any;
}> = {
    id: string;
    options: DataSchema[];
    hitComponent: React.FC<{
        hit: DataSchema;
        inputValue: string;
        onClose: () => any;
        index: number;
    }>;
    placeholder: string;
    getOptionLabel: (props: {
        option: DataSchema;
    }) => string;
    onSelect?: (props: {
        value: DataSchema;
    }) => any;
    onTextfieldChange?: (props: {
        value: string;
    }) => any;
    sx?: BoxProps['sx'];
    textFieldProps?: TextFieldProps;
    muiAutocompleteProps?: Partial<MuiAutocompleteProps<any, any, any, any>>;
    disableAutoFilter?: boolean;
    limit?: number;
};
/**
 * @example
 * <Autocomplete name='recipeQuery' />
 */
export default function Autocomplete<DataSchema extends {
    id: any;
}>(defaultProps: AutocompleteProps<DataSchema>): JSX.Element;
