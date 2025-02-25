import React from 'react'
import type { RenderElementProps } from 'slate-react'
import { Editable, useEditor } from 'slate-react'

import type { RichTextEditorProps } from '../index.js'

import {
  RichTextEditorBoldLeaf,
  RichTextEditorBoldMethods,
} from './customFormatting/RichTextEditorBold/RichTextEditorBold.js'
import type { RichTextEditorImageUploadElementNodeProps } from './customElements/RichTextEditorImageUpload/RichTextEditorImageUpload.js'
import { RichTextEditorImageUploadElement } from './customElements/RichTextEditorImageUpload/RichTextEditorImageUpload.js'

export type RichTextEditorEditableProps<FormSchema> = {
  toolbarButtons?: RichTextEditorProps<FormSchema>['toolbarButtons']
  name?: RichTextEditorProps<FormSchema>['name']
  placeholder?: RichTextEditorProps<FormSchema>['placeholder']
  label?: RichTextEditorProps<FormSchema>['label']
  readOnly?: boolean
}

export default function RichTextEditorEditable<FormSchema>(
  props: RichTextEditorEditableProps<FormSchema>,
) {
  const editor = useEditor()
  const renderLeaf = React.useCallback((props) => {
    return <CustomFormatting {...props} />
  }, [])

  return (
    <Editable
      placeholder={props.placeholder || props.label || String(props.name)}
      renderLeaf={renderLeaf}
      readOnly={props.readOnly}
      renderElement={(p) => {
        return (
          <CustomElements
            renderElementProps={p}
            toolbarButtons={
              props.toolbarButtons || {
                image: {},
              }
            }
          />
        )
      }}
      onKeyDown={(event) => {
        if (!event.ctrlKey) {
          return
        }

        switch (event.key) {
          case 'b': {
            event.preventDefault()
            RichTextEditorBoldMethods.toggleBoldMark({ editor })
            break
          }
        }
      }}
    />
  )
}

// Custom Types
export type RichTextEditorCustomElementTypes = {
  type: 'image' | 'paragraph'
  children: { text: string; bold?: true }[]
} & Partial<RichTextEditorImageUploadElementNodeProps>

declare module 'slate' {
  interface CustomTypes {
    Element: RichTextEditorCustomElementTypes
  }
}

// Custom Element Components
const CustomElements = (props: {
  renderElementProps: RenderElementProps
  toolbarButtons: RichTextEditorProps<any>['toolbarButtons']
}) => {
  switch (props.renderElementProps.element.type) {
    case 'image':
      return (
        <RichTextEditorImageUploadElement
          renderElementProps={props.renderElementProps}
          publicProps={props.toolbarButtons?.image}
        />
      )

    default:
      return (
        <p {...props.renderElementProps.attributes}>
          {props.renderElementProps.children}
        </p>
      )
  }
}

// Custom formatting Components
const CustomFormatting = (props: { leaf: any; attributes: any; children: any }) => {
  const leaf = props.leaf as {
    [K in keyof RichTextCustomElementTypesSchema]: any
  }

  if (leaf.bold) {
    return <RichTextEditorBoldLeaf attributes={props.attributes} text={props.children} />
  }

  return <span {...props.attributes}>{props.children}</span>
}

export type RichTextCustomElementTypesSchema = {
  bold: boolean
}
