import assert from '@useweb/assert'
import { type BaseEditor, Editor } from 'slate'

import type { RichTextCustomElementTypesSchema } from '../../RichTextEditorEditable/RichTextEditorEditable.js'

export type RichTextEditorAddMarkProps = {
  editor: BaseEditor
  name: keyof RichTextCustomElementTypesSchema
  value: any
}

export default function richTextEditorAddMark(props: RichTextEditorAddMarkProps) {
  assert<RichTextEditorAddMarkProps>({ props, requiredProps: ['editor'] })

  Editor.addMark(props.editor, props.name, props.value)
}

export type RichTextEditorAddMarkReturn = ReturnType<typeof richTextEditorAddMark>

type RichTextEditorRemoveMarkProps = Omit<RichTextEditorAddMarkProps, 'value'>

export const richTextEditorRemoveMark = (props: RichTextEditorRemoveMarkProps) => {
  assert<RichTextEditorRemoveMarkProps>({ props, requiredProps: ['editor'] })

  Editor.removeMark(props.editor, props.name)
}
