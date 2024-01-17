//https://storybook.js.org/docs/react/writing-docs/docs-page
import React from 'react'
import Button from '@mui/material/Button'

import Form from '../src/index'
import TextField from '../../fields/TextField/src'
import type { OptionProps } from '../../fields/Select/src'
import Select from '../../fields/Select/src'
import ChipSelector from '../../../../dataDisplay/ChipSelector/src'
import DatePicker from '../../fields/DatePicker/src'
import Counter from '../../fields/Counter/src'
import Checkbox from '../../fields/Checkbox/src'
import Radio from '../../fields/Radio/src'
import RatingInput from '../../fields/RatingInput/src'
import RangeSlider from '../../fields/RangeSlider/src'
import PhoneInput from '../../fields/PhoneInput/src'
import SelectPill from '../../fields/SelectPill/src'
import CheckboxPill from '../../fields/CheckboxPill/src'
import Switch from '../../fields/Switch/src'

export default {
  title: 'Input/Forms/Form',
  component: Form,
}

const Template = () => {
  const onSubmit = ({ formValues }) => {
    console.log(formValues)
  }

  const options: OptionProps[] = [
    {
      label: 'Season 1',
      value: 1,
    },
    {
      label: 'Season 2',
      value: 2,
    },
    {
      label: 'Season 3',
      value: 3,
    },
  ]

  return (
    <>
      <Form<any>
        onSubmit={onSubmit}
        sx={{ display: 'grid', gap: 2, width: '100%' }}
        defaultValues={{
          'test-switch': true,
        }}
        // onChange={(props) => console.log(props)}
      >
        <Switch name='test-switch' label='Switch' hint='this is a hint' />
        <PhoneInput name='phone' label='Phone Input' />
        <SelectPill name='test-select-pill' label='Select Pill' options={options} />
        <TextField name='test-textfield' label={'Textfield'} />
        <RangeSlider
          minName='test-rangeSlider-min'
          maxName={'test-rangeSlider-max'}
          label={'Rating Input'}
          min={1}
          max={10000}
        />
        <Radio
          name='test-radio'
          label='Radio'
          onChange={({ value }) => {
            console.log('radio', value)
          }}
        />
        <Checkbox
          name='test-checkbox'
          label='Checkbox'
          onChange={({ value }) => {
            console.log('checkbox', value)
          }}
        />
        <CheckboxPill
          title='Checkbox Pill'
          name='test-checkbox-pill'
          onChange={({ value }) => {
            console.log('checkbox pill', value)
          }}
        />
        <Counter name='test-counter' label='Counter' max={10} min={0} />
        <TextField
          label='Textfield with default value'
          name='test-textfield3'
          inputProps={{
            defaultValue: 'hello default',
          }}
        />
        <TextField name='test-Textarea' multiline label={'Textfield with multine'} />
        <DatePicker name='test-date-picker' label='Date Picker' />
        <Select
          placeholder='Season'
          name='selected_season'
          label='Select'
          options={options}
        />
        <RatingInput name='test-RatingInput' label={'Rating Input'} />
        <ChipSelector label='Chip Selector' name='seasons' options={options} />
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
