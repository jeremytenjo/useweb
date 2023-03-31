//https://storybook.js.org/docs/react/writing-docs/docs-page
import React, { useState } from 'react'
import Button from '@mui/material/Button'

import { Dialog, type DialogProps } from './component'
import Docs from './Dialog.docs'

const defaultArgs: DialogProps = {
  open: true,
  onClose(event, reason) {
    console.log('onClose', { event, reason })
  },
  children: null,
  title: 'Deactivate Account',
  ctas: (
    <>
      <Button
        sx={{
          width: 'fit-content',
        }}
        name='cancel'
      >
        Cancel
      </Button>

      <Button
        sx={{
          width: 'fit-content',
        }}
        name='accept'
      >
        Accept
      </Button>
    </>
  ),
  hideXIcon: false,
}

export default {
  title: 'Feedback/Dialog',
  args: defaultArgs,
  // https://storybook.js.org/docs/react/writing-docs/docs-page#remixing-docspage-using-doc-blocks
  parameters: {
    docs: {
      page: Docs,
    },
  },
}

const Template = (args) => {
  const [open, setOpen] = useState(false)

  return (
    <>
      <button onClick={() => setOpen((s) => !s)}>Toggle</button>

      <Dialog {...args} open={open} onClose={() => setOpen(false)}>
        Dialog
      </Dialog>
    </>
  )
}

export const Default = {
  render: (args) => {
    return <Template {...args} />
  },
}

// const variantArgs: DialogProps = {
//  name: 'World',
// }

// export const Variant = {
//  ...Default,
//  args: variantArgs
// }
