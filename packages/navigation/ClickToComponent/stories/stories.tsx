import React from 'react'
import type { Meta } from '@storybook/react'

import { ClickToComponent } from './component'

export default {
  title: 'Navigation/ClickToComponent',
  component: ClickToComponent,
} as Meta

const Template = () => {
  return (
    <>
      <ClickToComponent />
      <App />
    </>
  )
}

const App = () => {
  return (
    <div>
      <Button />
      <Box />
    </div>
  )
}

const Button = () => {
  return <button>hello button component</button>
}

const Box = () => {
  return <div>hello Box component</div>
}

export const Example = Template.bind({})
Example.args = {}
