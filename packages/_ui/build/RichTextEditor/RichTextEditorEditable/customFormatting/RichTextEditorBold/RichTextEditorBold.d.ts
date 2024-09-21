/// <reference types="react" />
import type { BaseEditor } from 'slate';
export type RichTextEditorBoldProps = {
    text: any;
    attributes: any;
};
export declare function RichTextEditorBoldLeaf(props: RichTextEditorBoldProps): JSX.Element;
export declare const RichTextEditorBoldMethods: {
    isBoldMarkActive(p: {
        editor: BaseEditor;
    }): boolean;
    toggleBoldMark(p: {
        editor: BaseEditor;
    }): void;
};
export declare const RichTextEditorBoldTriggerButton: () => JSX.Element;
