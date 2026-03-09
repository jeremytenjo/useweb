//https://storybook.js.org/docs/react/writing-docs/docs-page
import { useState } from 'react'
import Button from '@mui/material/Button'

import { Dialog, type DialogProps } from './component'

const defaultArgs: DialogProps = {
  open: true,
  onClose(event, reason) {
    console.log('onClose', { event, reason })
  },
  children: null,
  headerProps: {
    title: 'Deactivate Account',
  },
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
}

const Template = (args) => {
  const [open, setOpen] = useState(true)

  return (
    <>
      <button
        onClick={() => {
          return setOpen((s) => {
            return !s
          })
        }}
      >
        Toggle
      </button>

      <Dialog
        {...args}
        open={open}
        onClose={() => {
          return setOpen(false)
        }}
      >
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

const CtasPrefiARgs: DialogProps = {
  ctasPrefix: 'Hello',
  open: true,
  children: <>children</>,
  onClose(event, reason) {
    console.log('onClose', { event, reason })
  },
  ctas: <>ctas</>,
}

export const CtasPrefix = {
  ...Default,
  args: CtasPrefiARgs,
}
