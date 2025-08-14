//https://storybook.js.org/docs/react/writing-docs/docs-page
import React from 'react'
import AsyncTester from '@useweb/async-tester'

import getHumanDate, { type GetHumanDateProps } from '../src/index'

const defaultArgs: GetHumanDateProps = {
  name: 'getHumanDate',
}

export default {
  title: 'dataDisplay/getHumanDate',
  args: defaultArgs,
  component: getHumanDate,
}

const Template = (args: GetHumanDateProps) => {
  const fn = async () => getHumanDate(args)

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

// const variantArgs: GetHumanDateProps = {
//  name: 'World',
// }

// export const Variant = {
//  ...Default,
//  args: variantArgs
// }
