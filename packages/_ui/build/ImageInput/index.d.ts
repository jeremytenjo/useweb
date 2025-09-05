import { type ReactElement } from 'react';
import { type BoxProps } from '@mui/material/Box';
import { type RegisterOptions } from 'react-hook-form';
import type { FormFieldHeaderProps } from '@useweb/ui/FormFieldHeader';
import type { FileInputProps, FileInputValueSchema } from '@useweb/ui/FileInput';
import { AvatarProps } from '@useweb/ui/Avatar';
import { type SvgIconProps } from '@mui/material/SvgIcon';
export type ImageInputProps<FormSchema> = {
    name: keyof FormSchema;
    alt: string;
    accept?: FileInputProps<FormSchema>['inputProps']['accept'];
    loading?: boolean;
    showSkeletonIfNoValue?: boolean;
    defaultImage?: string;
    overrideImage?: string;
    inputProps?: FileInputProps<FormSchema>['inputProps'];
    svgIconProps?: SvgIconProps;
    sx?: BoxProps['sx'];
    hideErrorMessage?: boolean;
    innerSx?: BoxProps['sx'];
    errorSx?: BoxProps['sx'];
    id?: string;
    disabled?: boolean;
    required?: string;
    onChange?: (newValue: {
        value: FileInputValueSchema;
    }) => any;
    registerProps?: RegisterOptions;
    validate?: RegisterOptions['validate'];
    label?: ReactElement | string;
    forcedErrorMessage?: string;
    formFieldHeaderProps?: FormFieldHeaderProps;
    labelRightIcon?: ReactElement;
    labelWrapperSx?: BoxProps['sx'];
    hint?: ReactElement | string;
    hintSx?: BoxProps['sx'];
    avatarProps?: Partial<AvatarProps>;
    bottomContent?: any;
    hideEditIcon?: boolean;
};
/**
 * @example
 * <ImageInput name='recipeQuery' />
 */
export default function ImageInput<FormSchema>(defaultProps: ImageInputProps<FormSchema>): JSX.Element;
