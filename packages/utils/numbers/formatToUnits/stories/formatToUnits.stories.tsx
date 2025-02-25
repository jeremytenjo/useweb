//https://storybook.js.org/docs/react/writing-docs/docs-page
import React from 'react'
import AsyncTester from '@useweb/async-tester'

import formatToUnits, { type FormatToUnitsProps } from '../src/index'

const defaultArgs: FormatToUnitsProps = {
  number: 1231232,
}

export default {
  title: 'Users/jeremytenjo/Dev/useweb/packages/utils/numbers/formatToUnits',
  args: defaultArgs,
}

const Template = (args: FormatToUnitsProps) => {
  const fn = async () => {
    return formatToUnits(args)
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

// const variantArgs: FormatToUnitsProps = {
//  name: 'World',
// }

// export const Variant = {
//  ...Default,
//  args: variantArgs
// }
