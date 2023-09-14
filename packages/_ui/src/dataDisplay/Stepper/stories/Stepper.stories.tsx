//https://storybook.js.org/docs/react/writing-docs/docs-page
import React from 'react'

import Stepper, { type StepperProps } from '../src/index'

const defaultArgs: StepperProps = {
  steps: [
    {
      label: 'Step 1',
    },
    {
      label: 'Step 2',
    },
  ],
  activeStep: 0,
}

export default {
  title: 'Data Display/Stepper',
  args: defaultArgs,
}

const Template = (args: typeof defaultArgs) => {
  return (
    <>
      <Stepper {...args} />
    </>
  )
}

export const Default = {
  render: (args) => {
    return <Template {...args} />
  },
}

// const variantArgs: StepperProps = {
//  name: 'World',
// }

// export const Variant = {
//  ...Default,
//  args: variantArgs
// }
