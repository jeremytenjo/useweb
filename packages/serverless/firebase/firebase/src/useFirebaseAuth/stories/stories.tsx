import React from 'react'

import { useUsers } from '../src'

import Docs from './docs.mdx'

export default {
  title: 'Serverless/Firebase/useFirebase/useFirebaseAuth',
  // https://storybook.js.org/docs/react/writing-docs/docs-page#remixing-docspage-using-doc-blocks
  parameters: {
    docs: {
      page: Docs,
    },
  },
}

const Template = () => {
  return <div>example</div>
}

export const Example = Template.bind({})

// use users cache helper

const CacheHelpersTe = () => {
  const users = useUsers<any>()

  return (
    <div>
      <button
        onClick={() => {
          users.addUser({
            user: { uid: Math.random(), name: 'jeremy' },
          })
        }}
      >
        add
      </button>
      <button
        onClick={() => {
          console.log('HERE!')
        }}
      >
        remove
      </button>
      <button
        onClick={() => {
          const allUsers = users.findUserInCache({
            getFn({ cachedUsers }) {
              return cachedUsers
            },
          })
          console.log('allUsers', allUsers)
        }}
      >
        findUserInCache
      </button>
    </div>
  )
}

export const CacheHelpers = {
  render: () => {
    return <CacheHelpersTe />
  },
}
