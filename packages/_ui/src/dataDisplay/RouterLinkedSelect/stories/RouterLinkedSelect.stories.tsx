//https://storybook.js.org/docs/react/writing-docs/docs-page
import React from 'react'
import Form from '@useweb/ui/Form'
import { useRouter } from 'next/router'

import RouterLinkedSelect, { type RouterLinkedSelectProps } from '../src/index'

const defaultArgs: RouterLinkedSelectProps = {
  defaultValue: () => {
    return 'defaultValue'
  },
  label: 'Label',
  onChange: ({ value }) => {
    return console.log(value)
  },
  options: [
    { label: 'Option 1', value: 'option1' },
    { label: 'Option 2', value: 'option2' },
  ],
}

export default {
  title: 'dataDisplay/RouterLinkedSelect',
  args: defaultArgs,
}

const Template = (args: RouterLinkedSelectProps) => {
  return (
    <>
      <RouterLinkedSelect {...args} />
    </>
  )
}

export const Default = {
  render: (args) => {
    return <Template {...args} />
  },
}

// Mock Next.js router changes
const withRouterChanges: RouterLinkedSelectProps = {
  defaultValue: () => {
    return 'option1'
  },
  label: 'Select an option',
  onChange: ({ value }) => {
    console.log('Route will change to:', value)
  },
  options: [
    { label: 'Dashboard', value: '/dashboard' },
    { label: 'Settings', value: '/settings' },
    { label: 'Profile', value: '/profile' },
    { label: 'Logout', value: '/logout' },
  ],
}

export const WithRouterChanges = {
  ...Default,
  args: withRouterChanges,
}

// Track query changes in URL
const withQueryTracking: RouterLinkedSelectProps = {
  defaultValue: () => {
    return 'all'
  },
  label: 'Filter by status',
  onChange: ({ value }) => {
    console.log('Query param changed to:', value)
  },
  options: [
    { label: 'All', value: 'all' },
    { label: 'Active', value: 'active' },
    { label: 'Inactive', value: 'inactive' },
    { label: 'Pending', value: 'pending' },
  ],
  onRouteChange: ({ url }) => {
    console.log('Current URL with query:', url)
  },
}

export const WithQueryTracking = {
  ...Default,
  args: withQueryTracking,
}

// const variantArgs: RouterLinkedSelectProps = {
//  name: 'World',
// }

// export const Variant = {
//  ...Default,
//  args: variantArgs
// }
