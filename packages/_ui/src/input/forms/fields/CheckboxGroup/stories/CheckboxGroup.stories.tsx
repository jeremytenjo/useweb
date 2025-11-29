//https://storybook.js.org/docs/react/writing-docs/docs-page

import { ResetForm } from '@useweb/ui/Form'
import Button from '@mui/material/Button'

import Form from '../../../Form/src'
import CheckboxGroup, { type CheckboxGroupProps } from '../src/index'

type FormSchema = {
  categories: string[]
}

const defaultArgs: CheckboxGroupProps<FormSchema, ('horror' | 'action' | 'comedy')[]> = {
  name: 'categories',
  header: {
    label: 'Categories',
  },
  options: [
    {
      label: 'Horror',
      value: 'horror',
    },

    {
      label: 'Action',
      value: 'action',
    },

    {
      label: 'Comedy',
      value: 'comedy',
    },
  ],
}

export default {
  title: 'input/forms/fields/CheckboxGroup',
  args: defaultArgs,
}

const Template = (args) => {
  const onSubmit = (values) => {
    console.log(values.formValues)
  }

  return (
    <>
      <Form onSubmit={onSubmit} sx={{ display: 'grid', gap: 2, justifyContent: 'start' }}>
        <CheckboxGroup
          {...args}
          onChange={(props) => {
            // console.log('change', props)
          }}
          label='Enable'
          hint='This is a hint'
        />
        <Button type='submit'>Submit</Button>
      </Form>
    </>
  )
}

export const Default = {
  render: (args) => {
    return <Template {...args} />
  },
}

const DefaultValuesTemplate = (args) => {
  const onSubmit = (values) => {
    console.log(values.formValues)
  }

  return (
    <>
      <Form onSubmit={onSubmit} sx={{ display: 'grid', gap: 2, justifyContent: 'start' }}>
        <ResetForm<FormSchema>
          resetOnChange
          formValues={{
            categories: ['horror', 'action'], // Default values for the checkbox group
          }}
        />
        <CheckboxGroup
          {...args}
          onChange={(props) => {
            console.log('change', props)
          }}
          label='Enable'
          hint='This is a hint'
        />
        <Button type='submit'>Submit</Button>
      </Form>
    </>
  )
}

export const WithDefaultValues = {
  render: (args) => {
    return <DefaultValuesTemplate {...args} />
  },
}
