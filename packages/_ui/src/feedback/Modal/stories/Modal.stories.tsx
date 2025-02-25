//https://storybook.js.org/docs/react/writing-docs/docs-page
import React, { useState } from 'react'

import { Modal, type ModalProps } from './component'

const defaultArgs: ModalProps = {
  open: true,
  onClose: null,
  children: 'Modal',
}

export default {
  title: 'Feedback/Modal',
  args: defaultArgs,
}

const Template = (props) => {
  const [open, setOpen] = useState(false)

  return (
    <>
      {!props.trigger && (
        <button
          onClick={() => {
            return setOpen((s) => {
              return !s
            })
          }}
        >
          Toggle
        </button>
      )}

      <Modal
        {...props}
        open={open}
        onClose={() => {
          return setOpen(false)
        }}
      />
    </>
  )
}

export const Default = {
  render: (args) => {
    return <Template {...args} />
  },
}

const Hleoo = () => {
  return <div>open modal</div>
}

const variantArgs: ModalProps = {
  open: false,
  onClose: undefined,
  trigger: <Hleoo />,
}

export const WithButton = {
  ...Default,
  args: variantArgs,
}

// const variantArgs: ModalProps = {
//  name: 'World',
// }

// export const Variant = {
//  ...Default,
//  args: variantArgs
// }
