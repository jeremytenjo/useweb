//https://storybook.js.org/docs/react/writing-docs/docs-page

import UseDataUi, { type UseDataUiProps } from '../src/index'

const defaultArgs: UseDataUiProps<any> = {
  asyncFunctionVariable: {
    get: {
      data: [],
      fetching: false,
      error: null,
      exec: () => {
        return null
      },
      dataIsEmpty: true,
    },
  } as any,
  data: () => { return <div>data</div> },
  loading: () => { return <div>loading</div> },
  error: () => { return <div>error</div> },
}

export default {
  title: 'Data/UseDataUi',
  args: defaultArgs,
  component: UseDataUi,
}

const Template = (args: UseDataUiProps<any>) => {
  return (
    <>
      <UseDataUi {...args} />
    </>
  )
}

export const Default = {
  render: (args) => {
    return <Template {...args} />
  },
}

// const variantArgs: UseDataUiProps = {
//  name: 'World',
// }

// export const Variant = {
//  ...Default,
//  args: variantArgs
// }
