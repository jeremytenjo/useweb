//https://storybook.js.org/docs/react/writing-docs/docs-page
import React from 'react'
import AsyncTester from '@useweb/async-tester'

import requestGoogleAccountAccessToken, {
  revokeGoogleAccountAccess,
  getHasGrantedAllScopes,
  type RequestGoogleAccountAccessTokenProps,
  type RequestGoogleAccountAccessTokenReturn,
} from '../src/index'

const scopes = [
  'https://www.googleapis.com/auth/yt-analytics.readonly',
  'https://www.googleapis.com/auth/youtube.readonly',
]

const defaultArgs: RequestGoogleAccountAccessTokenProps = {
  // get from https://console.cloud.google.com/apis/credentials
  clientId: process.env.GOOGLE_CLIENT_ID as string,
  scopes,
}

export default {
  title: 'lib/integrations/Google/Google Identity Service',
  args: defaultArgs,
}

const Template = (args: typeof defaultArgs) => {
  const fn = async (triggerProps = {}) => {
    return await requestGoogleAccountAccessToken({ ...args, ...triggerProps })
  }

  return (
    <>
      <AsyncTester<
        RequestGoogleAccountAccessTokenReturn,
        RequestGoogleAccountAccessTokenProps
      >
        fn={fn}
      />
    </>
  )
}

export const RequestGoogleAccountAccessToken = {
  render: (args: RequestGoogleAccountAccessTokenProps) => {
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
      <AsyncTester<
        RequestGoogleAccountAccessTokenReturn,
        RequestGoogleAccountAccessTokenProps
      >
        fn={fn}
      />
    </>
  )
}

export const RevokeGoogleAccountAccessToken = {
  render: () => {
    return <Template2 />
  },
}

const Template4 = () => {
  const fn = async () => {
    const { tokenResponse } = await requestGoogleAccountAccessToken(defaultArgs)

    if (tokenResponse) {
      return await getHasGrantedAllScopes({ tokenResponse, scopes })
    }
    return { fail: 'true' }
  }

  return (
    <>
      <AsyncTester fn={fn} />
    </>
  )
}

export const GetHasGrantedAllScopes = {
  render: () => {
    return <Template4 />
  },
}
