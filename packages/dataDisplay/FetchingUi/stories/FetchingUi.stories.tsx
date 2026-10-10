//https://storybook.js.org/docs/react/writing-docs/docs-page

import { FetchingUi, type FetchingUiProps } from './component'

const defaultArgs: FetchingUiProps = {
  result: {
    example1: [
      {
        name: 'test01',
        age: 18,
        gender: 0,
        student: true,
        children: null,
      },
      {
        name: 'test02',
        age: 19,
        gender: 1,
        student: true,
        children: null,
      },
    ],
    example2: {
      friuts: ['apple', 'grape', 'jujube', 'pear'],
      transport: ['taxi', 'bus', 'metro', 'plane', 'train'],
    },
  },
  onClick: undefined,
  loading: undefined,
  error: undefined,
}

export default {
  title: 'Data Display/FetchingUi',
  args: defaultArgs,
}

const Template = (args) => {
  return (
    <>
      <FetchingUi {...args} />
    </>
  )
}

export const Default = {
  render: (args) => {
    return <Template {...args} />
  },
}

const variantArgs: FetchingUiProps = {
  ...defaultArgs,
  result: 'World',
}

export const StringResult = {
  ...Default,
  args: variantArgs,
}

// use to show a component with the result data
const withComponent: FetchingUiProps = {
  ...defaultArgs,
  result: {
    name: 'hello',
  },
  resultComponent: ({ result }) => {
    return <div>{result.name}</div>
  },
}

export const WithComponent = {
  ...Default,
  args: withComponent,
}

// use to trigger exec from another source, file input, other button, etc
const withTriggerComponent: FetchingUiProps = {
  ...defaultArgs,
  result: {
    name: Math.random(),
  },
  triggerComponent: ({ exec }) => {
    return (
      <div>
        <button
          onClick={() => {
            return exec({ newdata: 'hello' })
          }}
        >
          exec
        </button>
      </div>
    )
  },
}

export const WithTriggerComponent = {
  ...Default,
  args: withTriggerComponent,
}

// use to show confirmation dialog before executing
const withExecuteConfirmation: FetchingUiProps = {
  ...defaultArgs,
  onClick: async () => {
    await new Promise((resolve) => { return setTimeout(resolve, 1000) })
    return { confirmed: true }
  },
  enableExecuteConfirmation: {
    message: 'Are you sure?',
  },
  triggerLabel: 'Yes',
}

export const WithExecuteConfirmation = {
  ...Default,
  args: withExecuteConfirmation,
}
