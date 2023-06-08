//https://storybook.js.org/docs/react/writing-docs/docs-page
import React from 'react'
import Button from '@mui/material/Button'

import TextField from '../../fields/TextField/src'
import type { OptionProps } from '../../fields/Select/src';
import Select from '../../fields/Select/src'
import ChipSelector from '../../../../dataDisplay/ChipSelector/src'

import { Form } from './component'
import Docs from './Form.docs'

export default {
  title: 'Input/Forms/Form',
  args: {},
  // https://storybook.js.org/docs/react/writing-docs/docs-page#remixing-docspage-using-doc-blocks
  parameters: {
    docs: {
      page: Docs,
    },
  },
}

const Template = () => {
  const onSubmit = (values) => {
    console.log(values)
  }

  const options: OptionProps[] = [
    {
      label: 'Season 1',
      value: 1,
    },
    {
      label: 'Season 2',
      value: 2,
      disabled: true,
    },
    {
      label: 'Season 3',
      value: 3,
    },
  ]

  return (
    <>
      <Form
        onSubmit={onSubmit}
        sx={{ display: 'grid', gap: 2, width: '100%' }}
        onChange={(props) => console.log(props)}
      >
        <TextField name='test-textfield' />
        <TextField name='test-textfield1' />
        <TextField name='test-textfield2' />
        <TextField
          name='test-textfield3'
          inputProps={{
            defaultValue: 'hello default',
          }}
        />
        <TextField name='test-Textarea' multine />
        <Select placeholder='Season' name='selected_season' options={options} />
        <ChipSelector name='seasons' options={options} />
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

// const variantArgs: FormProps = {
//  name: 'World',
// }

// export const Variant = {
//  ...Default,
//  args: variantArgs
// }
