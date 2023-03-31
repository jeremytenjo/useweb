import React from 'react'
import Button from '@useweb/ui/Button'

import useSnackbar, { SnackbarProvider, SnackbarContent } from '../src'

export default {
  title: 'Feedback/Snackbar',
  args: {},
}

const Provider = ({ children }) => {
  return <SnackbarProvider>{children}</SnackbarProvider>
}

const Child = () => {
  const snackbar = useSnackbar()

  const trigger = () => {
    snackbar.show({
      message: `This is a snackbar`,
    })
  }

  return (
    <div>
      <button onClick={trigger}>Show</button>
    </div>
  )
}

export const Example = {
  render: () => {
    return (
      <Provider>
        <Child />
      </Provider>
    )
  },
}

export const SnackbarContentComponent = {
  render: () => {
    return (
      <SnackbarContent
        title='Successfully saved!'
        message='Anyone with a link can now view this file.'
        severity='success'
        ctas={[
          {
            component: <Button name='undo'>Accept</Button>,
          },
          {
            component: <Button name='undo'>Decline</Button>,
          },
        ]}
      />
    )
  },
}
// const variantArgs: SnackbarProps = {
//  name: 'World',
// }

// export const Variant = {
//  ...Default,
//  args: variantArgs
// }
