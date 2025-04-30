//https://storybook.js.org/docs/react/writing-docs/docs-page
import React from 'react'

import Firebase from '../../../../../../next-app/src/lib/integrations/Google/Firebase/firebase.js'

import { FirebaseFunctionTester, type FirebaseFunctionTesterProps } from './component'

const defaultArgs: FirebaseFunctionTesterProps = {
  functionName: 'helloWorld',
  payload: {
    name: 'Jeremy',
  },
}

export default {
  title: 'serverless/firebase/utils/FunctionTester',
  args: defaultArgs,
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
