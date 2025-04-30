import React from 'react'
import { initializeApp } from 'firebase/app'
import { getFunctions } from 'firebase/functions'
import type { Meta } from '@storybook/react'

import { FirebaseProvider } from '../../../../firebase/src/useFirebase/src'
import useFirebaseFunction from '../../useFirebaseFunction/src'
import ErrorMessage from '../../../../../../_ui/src/dataDisplay/ErrorMessage/src'
import firebaseConfig from '../../../../../../../next-app/src/lib/integrations/Google/Firebase/firebase.config.js'

const firebaseApp = initializeApp(firebaseConfig)
const functions = getFunctions()

export default {
  title: 'Serverless/Firebase/useFirebase/useFirebaseFunction',
  args: {},
} as Meta

const Template = (args) => {
  return (
    <FirebaseProvider
      firebaseConfig={firebaseConfig}
      firebaseApp={firebaseApp}
      envIsDev={process.env.NODE_ENV === 'development'}
      functions={functions}
    >
      {args.children}
    </FirebaseProvider>
  )
}

const Examp = () => {
  const helloWorld = useFirebaseFunction({ name: 'helloWorld' })

  return (
    <div>
      <button
        onClick={() => {
          return helloWorld.exec({
            payload: {
              name: 'jeremy',
            },
          })
        }}
      >
        Execute
      </button>
      <br />
      <br />
      <p>Result:</p>
      <br />

      {helloWorld.loading && 'Loading...'}
      {helloWorld.result && <div>{helloWorld?.result?.hello}</div>}
      {helloWorld.error && (
        <ErrorMessage error={helloWorld.error} message={helloWorld.error.toString()} />
      )}
    </div>
  )
}

export const Example = Template.bind({})
Example.args = {
  children: <Examp />,
}
