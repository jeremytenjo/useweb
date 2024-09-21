import React from 'react'
import type { BaseEditor } from 'slate'
import { Editor } from 'slate'
import { useSlate } from 'slate-react'
import IconButton from '@useweb/ui/IconButton'
import SvgIcon, { type SvgIconProps } from '@mui/material/SvgIcon'

import type { RichTextCustomElementTypesSchema } from '../../RichTextEditorEditable.js'
import richTextEditorAddMark, {
  richTextEditorRemoveMark,
} from '../../../utils/richTextEditorAddMark/richTextEditorAddMark.js'

export type RichTextEditorBoldProps = { text: any; attributes: any }

export function RichTextEditorBoldLeaf(props: RichTextEditorBoldProps) {
  return (
    <span
      {...props.attributes}
      style={{
        fontWeight: 'bold',
      }}
    >
      {props.text}
    </span>
  )
}

export const RichTextEditorBoldMethods = {
  isBoldMarkActive(p: { editor: BaseEditor }) {
    const marks = Editor.marks(p.editor) as RichTextCustomElementTypesSchema
    return Boolean(marks?.bold)
  },

  toggleBoldMark(p: { editor: BaseEditor }) {
    const isActive = RichTextEditorBoldMethods.isBoldMarkActive({
      editor: p.editor,
    })

    if (isActive) {
      richTextEditorRemoveMark({
        editor: p.editor,
        name: 'bold',
      })
    } else {
      richTextEditorAddMark({
        editor: p.editor,
        name: 'bold',
        value: true,
      })
    }
  },
}

export const RichTextEditorBoldTriggerButton = () => {
  const editor = useSlate()
  const marks = editor.getMarks() as RichTextCustomElementTypesSchema
  const isActive = Boolean(marks?.bold)

  return (
    <IconButton
      data-toolbarbutton-active={String(isActive)}
      name='RichTextEditorBoldTriggerButton'
      onClick={() => {
        RichTextEditorBoldMethods.toggleBoldMark({ editor })
      }}
    >
      <BoldToggleIcon />
    </IconButton>
  )
}

function BoldToggleIcon(props: SvgIconProps) {
  return (
    <SvgIcon
      {...(props || {})}
      sx={{
        width: ['12px', '15px'],
        height: 'auto',
        ...(props?.sx || {}),
      }}
      data-id='BoldToggleIcon'
      xmlns='http://www.w3.org/2000/svg'
      width='12'
      height='15'
      fill='none'
      viewBox='0 0 12 15'
    >
      <path
        fill='#ffffff'
        strokeWidth='.094'
        d='m9.423 6.912-.036.044.05.027A4.015 4.015 0 0 1 7.5 14.516H1.25a.89.89 0 0 1-.89-.891V1.75a.89.89 0 0 1 .89-.89h5.312a3.703 3.703 0 0 1 2.861 6.052ZM2.187 2.641h-.046v3.843h4.422a1.922 1.922 0 0 0 0-3.843H2.188Zm-.046 10.046v.047H7.5a2.234 2.234 0 1 0 0-4.468H2.141v4.422Z'
      />
    </SvgIcon>
  )
}
