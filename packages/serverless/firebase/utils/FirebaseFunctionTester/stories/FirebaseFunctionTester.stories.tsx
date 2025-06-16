//https://storybook.js.org/docs/react/writing-docs/docs-page
import React from 'react'

import { FirebaseFunctionTester, type FirebaseFunctionTesterProps } from './component'
import { FirebaseProvider } from '../../../firebase/src/useFirebase/src'
import { firebaseConfig } from '../../../firebase/firebase.config'
import { getFunctions } from 'firebase/functions'
import { initializeApp } from 'firebase/app'

const firebaseApp = initializeApp(firebaseConfig)
const functions = getFunctions()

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
    <FirebaseProvider
      firebaseConfig={firebaseConfig}
      firebaseApp={firebaseApp}
      envIsDev={process.env.NODE_ENV === 'development'}
      functions={functions}
    >
      <FirebaseFunctionTester {...args} />
    </FirebaseProvider>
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
