//https://storybook.js.org/docs/react/writing-docs/docs-page
import React from 'react'
import Text from '@useweb/ui/Text'

import sleep from '../../../../../utils/misc/sleep/sleep'

import { ConfirmationButton, type ConfirmationButtonProps } from './component'

const defaultArgs: ConfirmationButtonProps = {
  message:
    'Are you sure you want to deactivate your account? All of your data will be permanently removed. This action cannot be undone.',
  acceptButtonProps: {
    acceptText: 'Deactivate',
    loadingText: 'Deactivating...',
  },
  triggerButtonProps: {
    name: 'Deactivate Account',
    label: 'Deactivate Account',
  },
  fn: {
    fn: async () => {
      await sleep({ ms: 2000 })
      console.log('fn complete')
    },
  },
  onAccept: () => {
    console.log('onAccept')
  },
  onCancel: () => {
    console.log('onCancel')
  },
  dialogProps: {
    title: 'Deactivate Account',
  },
}

export default {
  title: 'Input/ConfirmationButton',
  args: defaultArgs,
  // https://storybook.js.org/docs/react/writing-docs/docs-page#remixing-docspage-using-doc-blocks
}

const Template = (args) => {
  return (
    <>
      <ConfirmationButton {...args} />
    </>
  )
}

export const Default = {
  render: (args) => {
    return <Template {...args} />
  },
}

const variantArgs: ConfirmationButtonProps = {
  ...defaultArgs,
  fn: {
    fn: async () => {
      throw new Error("I'm an error")
    },
  },
}

export const ErrorMessage = {
  ...Default,
  args: variantArgs,
}
