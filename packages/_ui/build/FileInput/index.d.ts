import React, { type ReactElement } from 'react';
import { type RegisterOptions } from 'react-hook-form';
import { type ButtonProps } from '@mui/material/Button';
import { type BoxProps } from '@useweb/ui/Box';
import { type ImageProps } from '@useweb/ui/Image';
export type FileInputValueSchema = {
    id?: string;
    src?: string;
    type?: 'image' | 'video' | 'doc';
    file?: File;
}[];
type FileProps = File[] | undefined;
export type FileInputProps<FormSchema> = {
    name: keyof FormSchema;
    onFileInput?: ({ files, }: {
        files: FileProps;
        event?: React.ChangeEvent<HTMLInputElement>;
    }) => any;
    label?: string | ReactElement;
    sx?: ButtonProps['sx'];
    disabled?: boolean;
    required?: string;
    isRequired?: boolean;
    onChange?: (newValue: {
        value: FileProps;
    }) => any;
    registerProps?: RegisterOptions;
    validate?: (p: {
        files: FileInputValueSchema;
        file: FileInputValueSchema[0] | undefined;
    }) => string | void;
    inputProps?: React.HTMLProps<HTMLInputElement>;
    buttonProps?: ButtonProps;
    error?: string | Error;
    errorSx?: ButtonProps['sx'];
    title?: ReactElement | string;
    titleSx?: ButtonProps['sx'];
    hint?: ReactElement | string;
    hintSx?: ButtonProps['sx'];
    hidePreviews?: boolean;
    imageFilePreviewProps?: {
        imageProps?: ImageProps;
        sx?: ButtonProps['sx'];
        overrideOnClick?: () => any;
    };
    docFilePreviewProps?: {
        sx?: ButtonProps['sx'];
    };
    labelRightIcon?: React.ReactNode;
    forcedErrorMessage?: string;
    allowAddOnPaste?: boolean;
};
/** Must be wrapped in a `@useweb/ui/Form` component
 *
 * `defaultValues` in form example:
 * @example
 <Form
 defaultValues={{
    productImage: [
      {
        src: 'url',
        type: 'image',
      },
    ],
  }
  */
export default function FileInput<FormSchema>(defaultProps: FileInputProps<FormSchema>): JSX.Element;
export type FilesPreviewListProps = {
    files: AddedFilesProps[];
    onRemove?: FileWrapperProps['onRemove'];
    disabled?: boolean;
    imageFilePreviewProps?: Partial<ImageFileProps<any>>;
    docFilePreviewProps?: Partial<DocFileProps>;
};
export declare function FilesPreviewList(props: FilesPreviewListProps): JSX.Element;
export type ImageFileProps<FormSchema> = {
    src: string | undefined;
} & FileInputProps<FormSchema>['imageFilePreviewProps'];
export declare const ImageFile: React.MemoExoticComponent<(<FormSchema>(props: ImageFileProps<FormSchema>) => JSX.Element)>;
export type DocFileProps = {
    fileType: File['type'];
    fileName: string;
    sx?: BoxProps['sx'];
};
export declare function DocFile(props: DocFileProps): JSX.Element;
type AddedFilesProps = {
    id: string;
    file?: File;
    type?: 'image' | 'doc' | 'video';
    src?: string;
    name?: string;
};
type FileWrapperProps = {
    id: string;
    children: any;
    onRemove?: (props: {
        updatedAddedFiles: AddedFilesProps[];
    }) => any;
    addedFiles: AddedFilesProps[];
    disabled?: boolean;
};
export {};
