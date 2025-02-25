import React from 'react'
import { createEditor } from 'slate'
import { Slate, withReact } from 'slate-react'

import RichTextEditorEditable from '../RichTextEditorEditable/RichTextEditorEditable.js'

export type RichTextEditorViewerProps = { value: string | undefined }

export default function RichTextEditorViewer(props: RichTextEditorViewerProps) {
  const [editor] = React.useState(() => {
    return withReact(createEditor())
  })
  const value = JSON.parse(props.value || '[]')

  return (
    <Slate key={value} editor={editor} initialValue={value}>
      <RichTextEditorEditable readOnly />
    </Slate>
  )
}
