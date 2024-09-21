/// <reference types="react" />
import type { RenderElementProps } from 'slate-react';
import { type SvgIconProps } from '@mui/material/SvgIcon';
type OnImageAddedDataSchema = {
    id: string;
    url: string;
    storageRef: any;
};
export type RichTextEditorImageUploadElementCustomPublicProps = {
    onImageAdded?: (p: {
        file: File;
    }) => Promise<OnImageAddedDataSchema>;
    onImageAddedError?: (p: {
        error: any;
    }) => any;
    onImageRemoved?: (p: OnImageAddedDataSchema) => Promise<any>;
    onImageRemovedError?: (p: {
        error: any;
    }) => any;
};
export type RichTextEditorImageUploadElementNodeProps = {
    url: string;
};
export type RichTextEditorImageUploadProps = {
    renderElementProps: RenderElementProps;
    publicProps: RichTextEditorImageUploadElementCustomPublicProps;
};
export declare function RichTextEditorImageUploadElement(props: RichTextEditorImageUploadProps): JSX.Element;
export declare const RichTextEditorImageUploadTriggerButton: () => JSX.Element;
export declare function ImageUploadIcon(props: SvgIconProps): JSX.Element;
export declare const withImages: (editor: any) => any;
export {};
