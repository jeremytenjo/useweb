import React from 'react'
import type { BoxProps } from '@useweb/ui/Box'
import Box from '@useweb/ui/Box'
import type { CustomFieldProps } from '@useweb/ui/CustomField'
import CustomField, { useCustomField } from '@useweb/ui/CustomField'
import type { Descendant } from 'slate'
import { createEditor, Transforms } from 'slate'
import { withHistory } from 'slate-history'
import type { ReactEditor } from 'slate-react'
import { Slate, withReact } from 'slate-react'

import type { RichTextEditorImageUploadElementCustomPublicProps } from './RichTextEditorEditable/customElements/RichTextEditorImageUpload/RichTextEditorImageUpload'
import {
  RichTextEditorImageUploadTriggerButton,
  withImages,
} from './RichTextEditorEditable/customElements/RichTextEditorImageUpload/RichTextEditorImageUpload'
import { RichTextEditorBoldTriggerButton } from './RichTextEditorEditable/customFormatting/RichTextEditorBold/RichTextEditorBold'
import RichTextEditorEditable from './RichTextEditorEditable/RichTextEditorEditable'
import RichTextEditorViewer from './RichTextEditorViewer/RichTextEditorViewer'

export { RichTextEditorEditable, RichTextEditorViewer }

export type RichTextEditorProps<FormSchema> = Partial<
  Omit<CustomFieldProps<FormSchema, any>, 'name'>
> & {
  name: keyof FormSchema
  toolbarButtons?: {
    bold?: boolean
    image?: RichTextEditorImageUploadElementCustomPublicProps
  }
  label?: string
  sx?: BoxProps['sx']
  initialValue?: Descendant[]
  placeholder?: string
  disabled?: boolean
}

export default function RichTextEditor<FormSchema>(
  props: RichTextEditorProps<FormSchema>,
) {
  const addedIntialValueRef = React.useRef(false)
  const [editor] = React.useState<ReactEditor>(() => {
    return withImages(withHistory(withReact(createEditor())))
  })
  const field = useCustomField<any, any>({
    name: props.name,
  })
  const formDefaultValue = field.formContext.formState.defaultValues?.[props.name]

  const isFieldEmpty = (p: { descendants: Descendant[] }) => {
    const resetP = p.descendants as any
    const isEmpty = p.descendants.length <= 1 && !resetP?.[0]?.children?.[0]?.text

    return { isEmpty }
  }

  const initialValue = React.useMemo(() => {
    const formDefaultValueJSON = formDefaultValue
      ? JSON.parse(formDefaultValue)
      : undefined

    const d = props.initialValue ||
      formDefaultValueJSON || [
        {
          type: 'paragraph',
          children: [{ text: '' }],
        },
      ]

    return d
  }, [props.initialValue, formDefaultValue])

  React.useEffect(() => {
    const isEmpty = isFieldEmpty({ descendants: initialValue }).isEmpty

    if (!isEmpty && !addedIntialValueRef.current) {
      field.setValue({
        value: JSON.stringify(initialValue),
      })

      editor.children = initialValue

      // prevent from looping infinitly
      addedIntialValueRef.current = true
    }
  }, [initialValue])

  const resetRichTextEditor = () => {
    // reset field value
    field.setValue({
      value: JSON.stringify(initialValue),
    })

    // loop delete all
    editor.children.map(() => {
      Transforms.delete(editor, { at: [0] })
    })

    // reset init
    editor.children = [
      {
        type: 'paragraph',
        children: [{ text: '' }],
      },
    ]
  }

  React.useEffect(() => {
    if (field.value === 'reset_RichTextEditor_now') {
      resetRichTextEditor()
    }
  }, [field.value])

  return (
    <Slate
      editor={editor}
      initialValue={initialValue}
      onValueChange={(p) => {
        const isEmpty = isFieldEmpty({ descendants: p }).isEmpty

        if (isEmpty) {
          field.setValue({
            value: '',
          })
        } else {
          field.setValue({
            value: JSON.stringify(p),
          })
        }
      }}
    >
      <CustomField<any, any>
        data-id='RichTextEditor'
        name={props.name}
        header={{
          ...props.header,
          label: props.label,
        }}
        isRequired={props.isRequired}
        required={props.required}
        sx={{
          ...props.sx,

          '& [role="textbox"]': {
            p: 1,
            fontSize: '14px',
            color: 'neutral.100',
            outline: 'none !important',
            minHeight: ['200px !important', '400px !important'],

            ...props?.sx?.['& [role="textbox"]'],

            ...(props.disabled && {
              pointerEvents: 'none',
            }),

            '& [data-slate-placeholder="true"]': {
              top: '8px !important',
              fontWeight: 'normal !important',
              opacity: '1 !important',
              color: '#bcbcbc',
            },
          },
        }}
      >
        <Box
          data-id='RichTextEditorContent'
          sx={{
            backgroundColor: 'neutral.300',
            border: '1px solid',
            borderColor: 'neutral.300',
            borderRadius: '14px',
          }}
        >
          {(props.toolbarButtons?.image || props.toolbarButtons?.bold) && (
            <Box
              data-id='RichTextEditorContentToolbar'
              sx={{
                borderBottom: '1px solid',
                borderColor: 'neutral.250',
                p: 1,
                display: 'flex',
                gap: 1,

                '& [data-toolbarbutton-active="true"]': {
                  backgroundColor: 'neutral.250',
                },
                ...(props.disabled && {
                  pointerEvents: 'none',
                }),
              }}
            >
              {props.toolbarButtons?.image && <RichTextEditorImageUploadTriggerButton />}
              {props.toolbarButtons?.bold && <RichTextEditorBoldTriggerButton />}
            </Box>
          )}

          <RichTextEditorEditable<FormSchema>
            name={props.name}
            toolbarButtons={props.toolbarButtons}
            placeholder={props.placeholder}
            label={props.label}
          />
        </Box>
      </CustomField>
    </Slate>
  )
}
