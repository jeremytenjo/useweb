//https://storybook.js.org/docs/react/writing-docs/docs-page
import React from 'react'
import AsyncTester from '@useweb/async-tester'

import requestGoogleAccountAccess, {
  type RequestGoogleAccountAccessProps,
  type RequestGoogleAccountAccessReturn,
} from '../src/index'

const defaultArgs: RequestGoogleAccountAccessProps = {
  // get from https://console.cloud.google.com/apis/credentials
  clientId: process.env.GOOGLE_CLIENT_ID as string,
  scopes: [
    'https://www.googleapis.com/auth/yt-analytics.readonly',
    'https://www.googleapis.com/auth/youtube.readonly',
  ],
}

export default {
  title: 'lib/integrations/Google/GoogleIdentity/Request Google Account Access',
  args: defaultArgs,
}

const Template = (args: typeof defaultArgs) => {
  const fn = async (triggerProps = {}) => {
    return await requestGoogleAccountAccess({ ...args, ...triggerProps })
  }

  return (
    <>
      <AsyncTester<RequestGoogleAccountAccessReturn, RequestGoogleAccountAccessProps>
        fn={fn}
      />
    </>
  )
}

export const Default = {
  render: (args: RequestGoogleAccountAccessProps) => {
    return <Template {...args} />
  },
}

// const variantArgs: RequestGoogleAccountAccessProps = {
//  name: 'World',
// }

// export const Variant = {
//  ...Default,
//  args: variantArgs
// }
