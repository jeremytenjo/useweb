/// <reference types="react" />
import type { Descendant } from 'slate';
import type { BoxProps } from '@useweb/ui/Box';
import type { CustomFieldProps } from '@useweb/ui/CustomField';
import RichTextEditorEditable from './RichTextEditorEditable/RichTextEditorEditable';
import type { RichTextEditorImageUploadElementCustomPublicProps } from './RichTextEditorEditable/customElements/RichTextEditorImageUpload/RichTextEditorImageUpload';
import RichTextEditorViewer from './RichTextEditorViewer/RichTextEditorViewer';
export { RichTextEditorEditable, RichTextEditorViewer };
export type RichTextEditorProps<FormSchema> = Partial<Omit<CustomFieldProps<FormSchema, any>, 'name'>> & {
    name: keyof FormSchema;
    toolbarButtons?: {
        bold?: boolean;
        image?: RichTextEditorImageUploadElementCustomPublicProps;
    };
    label?: string;
    sx?: BoxProps['sx'];
    initialValue?: Descendant[];
    placeholder?: string;
    disabled?: boolean;
};
export default function RichTextEditor<FormSchema>(props: RichTextEditorProps<FormSchema>): JSX.Element;
