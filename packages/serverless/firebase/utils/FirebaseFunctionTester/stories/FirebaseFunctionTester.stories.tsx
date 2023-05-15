//https://storybook.js.org/docs/react/writing-docs/docs-page
import React from 'react'

import Firebase from '../../../../../../firebase/firebase'

import { FirebaseFunctionTester, type FirebaseFunctionTesterProps } from './component'
import Docs from './FirebaseFunctionTester.docs'

const defaultArgs: FirebaseFunctionTesterProps = {
  functionName: 'helloWorld',
  payload: {
    name: 'Jeremy',
  },
}

export default {
  title: 'serverless/firebase/utils/FunctionTester',
  args: defaultArgs,
  // https://storybook.js.org/docs/react/writing-docs/docs-page#remixing-docspage-using-doc-blocks
  parameters: {
    docs: {
      page: Docs,
    },
  },
}

const Template = (args) => {
  return (
    <Firebase>
      <FirebaseFunctionTester {...args} />
    </Firebase>
  )
}

export const Default = {
  render: (args) => {
    return <Template {...args} />
  },
}

// const variantArgs: FirebaseFunctionTesterProps = {
//  name: 'World',
// }

// export const Variant = {
//  ...Default,
//  args: variantArgs
// }
