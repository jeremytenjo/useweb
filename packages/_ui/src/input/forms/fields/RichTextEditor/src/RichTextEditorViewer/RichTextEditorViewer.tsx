import React from 'react'
import { createEditor } from 'slate'
import { Slate, withReact } from 'slate-react'

import RichTextEditorEditable from '../RichTextEditorEditable/RichTextEditorEditable.js'

export type RichTextEditorViewerProps = { value: string | undefined }

export default function RichTextEditorViewer(props: RichTextEditorViewerProps) {
  const [editor] = React.useState(() => withReact(createEditor()))

  return (
    <Slate editor={editor} initialValue={JSON.parse(props.value || '[]')}>
      <RichTextEditorEditable readOnly />
    </Slate>
  )
}
