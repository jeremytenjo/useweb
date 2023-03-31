import React from 'react'
import Button from '@useweb/ui/Button'
import Box from '@useweb/ui/Box'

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
      <Box sx={{ display: 'grid', gap: 2 }}>
        <Toast title='Successfully saved!' />

        <Toast
          title='Successfully saved!'
          message='Anyone with a link can now view this file. 
        klajsdfk ak dfjkajs df;kj a;ksj df;k ajdf;kja sdf ahsdf;ajskdfka sjdfl adfj;lka jdfk akdjf lkaj sdfklaskldfj akls;dfk asdfk akldf'
          ctas={[
            {
              component: <Button name='undo'>Accept</Button>,
            },
            {
              component: <Button name='undo'>Decline</Button>,
            },
          ]}
        />

        <Toast
          severity='error'
          hideSeverity
          title='Error saved!'
          message='Anyone with a link can now view this file. 
        klajsdfk ak dfjkajs df;kj a;ksj df;k ajdf;kja sdf ahsdf;ajskdfka sjdfl adfj;lka jdfk akdjf lkaj sdfklaskldfj akls;dfk asdfk akldf'
          ctas={[
            {
              component: <Button name='undo'>Accept</Button>,
            },
            {
              component: <Button name='undo'>Decline</Button>,
            },
          ]}
        />
        <Toast
          severity='error'
          title='Error saved!'
          message='Anyone with a link can now view this file. 
        klajsdfk ak dfjkajs df;kj a;ksj df;k ajdf;kja sdf ahsdf;ajskdfka sjdfl adfj;lka jdfk akdjf lkaj sdfklaskldfj akls;dfk asdfk akldf'
          ctas={[
            {
              component: <Button name='undo'>Accept</Button>,
            },
            {
              component: <Button name='undo'>Decline</Button>,
            },
          ]}
        />
        <Toast
          severity='info'
          title='Info saved!'
          message='Anyone with a link can now view this file. 
        klajsdfk ak dfjkajs df;kj a;ksj df;k ajdf;kja sdf ahsdf;ajskdfka sjdfl adfj;lka jdfk akdjf lkaj sdfklaskldfj akls;dfk asdfk akldf'
          ctas={[
            {
              component: <Button name='undo'>Accept</Button>,
            },
            {
              component: <Button name='undo'>Decline</Button>,
            },
          ]}
        />
        <Toast
          severity='warning'
          title='Warning saved!'
          message='Anyone with a link can now view this file. 
        klajsdfk ak dfjkajs df;kj a;ksj df;k ajdf;kja sdf ahsdf;ajskdfka sjdfl adfj;lka jdfk akdjf lkaj sdfklaskldfj akls;dfk asdfk akldf'
          ctas={[
            {
              component: <Button name='undo'>Accept</Button>,
            },
            {
              component: <Button name='undo'>Decline</Button>,
            },
          ]}
        />
      </Box>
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
