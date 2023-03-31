import React from 'react'
import Button from '@useweb/ui/Button'

import useSnackbar, { SnackbarProvider, Toast } from '../src'

export default {
  title: 'Feedback/Snackbar',
  args: {},
  parameters: {
    theme: 'dark',
  },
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

export const ToastComponent = {
  render: () => {
    return (
      <Toast
        title='Successfully saved!'
        message='Anyone with a link can now view this file. 
        klajsdfk ak dfjkajs df;kj a;ksj df;k ajdf;kja sdf ahsdf;ajskdfka sjdfl adfj;lka jdfk akdjf lkaj sdfklaskldfj akls;dfk asdfk akldf'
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
