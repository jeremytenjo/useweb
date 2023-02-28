//https://storybook.js.org/docs/react/writing-docs/docs-page
import React from 'react'
import AsyncTester from '@useweb/async-tester'

import date, { type DateProps, getDateTimestamp } from '../src/index'

import Docs from './date.docs'

const defaultArgs: DateProps = {} as any

export default {
  title: 'Users/jeremytenjo/Dev/useweb/packages/dataDisplay/date',
  args: defaultArgs,
  // https://storybook.js.org/docs/react/writing-docs/docs-page#remixing-docspage-using-doc-blocks
  parameters: {
    docs: {
      page: Docs,
    },
  },
}

const Template = (args: DateProps) => {
  const fn = async () => date(args)

  const currentDate = getDateTimestamp()

  console.log(currentDate)

  return (
    <>
      <p>getDateTimestamp()</p>
      <br />
      <p>{currentDate}</p> = <p>{date(currentDate).format('DD/MM/YYYY HH:mm:ss')}</p>
    </>
  )
}

export const Default = {
  render: (args) => {
    return <Template {...args} />
  },
}

// const variantArgs: DateProps = {
//  name: 'World',
// }

// export const Variant = {
//  ...Default,
//  args: variantArgs
// }
