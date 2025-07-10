//https://storybook.js.org/docs/react/writing-docs/docs-page
import React, { useEffect, useState } from 'react'
import Box from '@useweb/ui/Box'

import Form, { ResetForm } from '../../../Form/src'
import RadioGroup, { type RadioGroupProps } from '../src/index'

const defaultArgs: RadioGroupProps<any> = {
  name: 'car',
  options: [
    {
      value: 'toyota',
      component: <div>toyota</div>,
    },
    {
      value: 'honda',
      component: <div>honda</div>,
    },
  ],
}

export default {
  title: 'Input/Forms/fields/RadioGroup',
  component: RadioGroup,
  args: defaultArgs,
}

const Template = (args) => {
  const [defaultVAlue, setDefaultVAlue] = useState<string | undefined>(undefined)
  const onSubmit = ({ formValues }) => {
    console.log(formValues)
  }

  useEffect(() => {
    setDefaultVAlue('honda')
  }, [])

  return (
    <>
      <Form onSubmit={onSubmit}>
        <RadioGroup<{ title: string; lastName: string }> {...args} />

        <div>
          <button type='submit'>Submit</button>
        </div>
      </Form>

      <Box data-id='BoxName' sx={{ mt: 2 }}>
        with default value
      </Box>
      <Form
        onSubmit={onSubmit}
        defaultValues={{
          car: defaultVAlue,
        }}
      >
        <RadioGroup<{ title: string; lastName: string }> {...args} />
        <ResetForm
          resetOnChange={!!defaultVAlue}
          formValues={{
            car: defaultVAlue,
          }}
        />

        <button type='submit'>Submit</button>
      </Form>
    </>
  )
}

export const Default = {
  render: (args) => {
    return <Template {...args} />
  },
}

// export const Variant = {
//  ...Default,
//  args: variantArgs
// }
