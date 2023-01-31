//https://storybook.js.org/docs/react/writing-docs/docs-page
import React from 'react'
import AsyncTester from '@useweb/async-tester'

import requestGoogleAccountAccess, {
  revokeGoogleAccountAccess,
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
  title: 'lib/integrations/Google/Google Identity Service',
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

export const RequestGoogleAccountAccess = {
  render: (args: RequestGoogleAccountAccessProps) => {
    return <Template {...args} />
  },
}

const Template2 = () => {
  const fn = async () => {
    return await revokeGoogleAccountAccess({
      accessToken:
        'ya29.a0AVvZVsoGkwicDuJd7GlLjZ8NvaHuuVXrD6vs6zEsPaG5lqyfQGVwHu-uU5Z5CR3gOk4v5Lz-t0vkpjnbUx5smIS1i7ksxItrSDk2865H3Qaqfr2b7lK1rQ9fvIKppXhsz_BEes8kqP7hUE2xTmoktBX_1aD4aCgYKAewSARISFQGbdwaIDK5zFuIPlNiBCR-R_Y6ybA0163',
    })
  }

  return (
    <>
      <AsyncTester<RequestGoogleAccountAccessReturn, RequestGoogleAccountAccessProps>
        fn={fn}
      />
    </>
  )
}

export const RevokeGoogleAccountAccess = {
  render: () => {
    return <Template2 />
  },
}
