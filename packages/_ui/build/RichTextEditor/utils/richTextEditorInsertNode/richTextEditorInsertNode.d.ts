import type { BaseEditor } from 'slate';
import type { RichTextEditorCustomElementTypes } from '../../RichTextEditorEditable/RichTextEditorEditable.js';
export type RichTextEditorInsertNodeProps = {
    editor: BaseEditor;
    node: RichTextEditorCustomElementTypes;
};
export default function richTextEditorInsertNode(props: RichTextEditorInsertNodeProps): void;
export type RichTextEditorInsertNodeReturn = ReturnType<typeof richTextEditorInsertNode>;
