import { type BaseEditor } from 'slate';
import type { RichTextCustomElementTypesSchema } from '../../RichTextEditorEditable/RichTextEditorEditable.js';
export type RichTextEditorAddMarkProps = {
    editor: BaseEditor;
    name: keyof RichTextCustomElementTypesSchema;
    value: any;
};
export default function richTextEditorAddMark(props: RichTextEditorAddMarkProps): void;
export type RichTextEditorAddMarkReturn = ReturnType<typeof richTextEditorAddMark>;
type RichTextEditorRemoveMarkProps = Omit<RichTextEditorAddMarkProps, 'value'>;
export declare const richTextEditorRemoveMark: (props: RichTextEditorRemoveMarkProps) => void;
export {};
