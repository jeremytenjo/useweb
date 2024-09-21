import assert from '@useweb/assert'
import type { BaseEditor } from 'slate'
import { Transforms } from 'slate'

import type { RichTextEditorCustomElementTypes } from '../../RichTextEditorEditable/RichTextEditorEditable.js'

export type RichTextEditorInsertNodeProps = {
  editor: BaseEditor
  node: RichTextEditorCustomElementTypes
}

export default function richTextEditorInsertNode(props: RichTextEditorInsertNodeProps) {
  assert<RichTextEditorInsertNodeProps>({ props, requiredProps: ['editor', 'node'] })

  Transforms.insertNodes(props.editor, props.node)
}

export type RichTextEditorInsertNodeReturn = ReturnType<typeof richTextEditorInsertNode>
