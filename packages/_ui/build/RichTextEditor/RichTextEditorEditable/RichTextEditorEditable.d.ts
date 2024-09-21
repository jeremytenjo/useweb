/// <reference types="react" />
import type { RichTextEditorProps } from '../index.js';
import type { RichTextEditorImageUploadElementNodeProps } from './customElements/RichTextEditorImageUpload/RichTextEditorImageUpload.js';
export type RichTextEditorEditableProps<FormSchema> = {
    toolbarButtons?: RichTextEditorProps<FormSchema>['toolbarButtons'];
    name?: RichTextEditorProps<FormSchema>['name'];
    placeholder?: RichTextEditorProps<FormSchema>['placeholder'];
    label?: RichTextEditorProps<FormSchema>['label'];
    readOnly?: boolean;
};
export default function RichTextEditorEditable<FormSchema>(props: RichTextEditorEditableProps<FormSchema>): JSX.Element;
export type RichTextEditorCustomElementTypes = {
    type: 'image' | 'paragraph';
    children: {
        text: string;
        bold?: true;
    }[];
} & Partial<RichTextEditorImageUploadElementNodeProps>;
declare module 'slate' {
    interface CustomTypes {
        Element: RichTextEditorCustomElementTypes;
    }
}
export type RichTextCustomElementTypesSchema = {
    bold: boolean;
};
