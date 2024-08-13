import React from 'react';
import { type BoxProps } from '@mui/material/Box';
import { type AutocompleteProps as MuiAutocompleteProps } from '@mui/material/Autocomplete';
import { type TextFieldProps } from '@mui/material/TextField';
export type AutocompleteProps<DataSchema> = {
    id: string;
    options: DataSchema[];
    hitComponent: React.FC<{
        hit: DataSchema;
        onClose: () => any;
    }>;
    placeholder: string;
    getOptionLabel: (props: {
        option: DataSchema;
    }) => string;
    onTextfieldChange?: (props: {
        value: string;
    }) => any;
    sx?: BoxProps['sx'];
    textFieldProps?: TextFieldProps;
    muiAutocompleteProps?: Partial<MuiAutocompleteProps<any, any, any, any>>;
};
/**
 * @example
 * <Autocomplete name='recipeQuery' />
 */
export default function Autocomplete<DataSchema>(defaultProps: AutocompleteProps<DataSchema>): JSX.Element;
