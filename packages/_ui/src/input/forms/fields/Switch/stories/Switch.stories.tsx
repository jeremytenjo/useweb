//https://storybook.js.org/docs/react/writing-docs/docs-page

import Button from '@mui/material/Button'

import Form from '../../../Form/src'

import { Switch, type SwitchProps } from './component'

type StorySchema = {
  isCreator: boolean
}

const defaultArgs: SwitchProps<StorySchema> = {
  name: 'isCreator',
}

export default {
  title: 'Input/forms/fields/Switch',
  args: defaultArgs,
  // https://storybook.js.org/docs/react/writing-docs/docs-page#remixing-docspage-using-doc-blocks
}

const Template = (args) => {
  const onSubmit = (values) => {
    console.log(values)
  }

  return (
    <>
      <Form onSubmit={onSubmit} sx={{ display: 'grid', gap: 2, justifyContent: 'start' }}>
        <Switch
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

export const Default = {
  render: (args) => {
    return <Template {...args} />
  },
}

// const variantArgs: SwitchProps = {
//  name: 'World',
// }

export const DisabledField = {
  ...Default,
  args: {
    disabled: true,
  },
}
export const Loading = {
  ...Default,
  args: {
    loading: true,
  },
}
