//https://storybook.js.org/docs/react/writing-docs/docs-page
import React, { useState } from 'react'

import { Modal, type ModalProps } from './component'
import Docs from './Modal.docs'

const defaultArgs: ModalProps = {
  open: true,
  onClose: null,
  children: 'Modal',
}

export default {
  title: 'Feedback/Modal',
  args: defaultArgs,
  // https://storybook.js.org/docs/react/writing-docs/docs-page#remixing-docspage-using-doc-blocks
  parameters: {
    docs: {
      page: Docs,
    },
  },
}

const Template = (props) => {
  const [open, setOpen] = useState(false)

  return (
    <>
      {!props.trigger && <button onClick={() => setOpen((s) => !s)}>Toggle</button>}

      <Modal {...props} open={open} onClose={() => setOpen(false)} />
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
