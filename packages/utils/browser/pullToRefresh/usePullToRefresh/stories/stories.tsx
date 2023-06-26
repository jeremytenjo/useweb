import React from 'react'
import type { Meta } from '@storybook/react'

import useOnPullToRefresh from '../src'

export default {
  title: 'Dom/usePullToRefresh',
  component: useOnPullToRefresh,
} as Meta

const Template = () => {
  useOnPullToRefresh(() => {
    console.log('refreshed')
  })

  return <div>Pull to refresh me</div>
}

export const Example = Template.bind({})
Example.args = {}
