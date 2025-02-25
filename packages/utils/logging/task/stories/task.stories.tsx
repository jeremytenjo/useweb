//https://storybook.js.org/docs/react/writing-docs/docs-page
import React from 'react'
import AsyncTester from '@useweb/async-tester'

import task, { type TaskProps } from '../src/index'

const defaultArgs: TaskProps = {
  title: 'Task',
  fn(props) {
    console.log('props', props)
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve('done')
      }, 1000)
    })
  },
}

export default {
  title: 'Utils/logging/task',
  args: defaultArgs,
}

const Template = (args: TaskProps) => {
  const fn = async () => {
    return task(args)
  }

  return (
    <>
      <AsyncTester fn={fn} autoExec />
    </>
  )
}

export const Default = {
  render: (args) => {
    return <Template {...args} />
  },
}

// const variantArgs: TaskProps = {
//  name: 'World',
// }

// export const Variant = {
//  ...Default,
//  args: variantArgs
// }
