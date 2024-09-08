import React from 'react'

import ClickToComponent from '../../packages/navigation/ClickToComponent/src/ClickToComponent'
import { UiLocalizationProvider } from '../../packages/_ui/src/input/forms/fields/DatePicker/src'

import UsewebTheme from './theme/usewebTheme'

const isProd = process.env.NODE_ENV === 'production'

export const parameters = {
  controls: {
    matchers: {
      color: /(background|color)$/i,
      date: /Date$/,
    },
  },
  options: {
    viewMode: isProd ? 'docs' : undefined,
    storySort: {
      order: ['Introduction', '*'],
    },
  },
}

export const decorators = [
  (Story) => {
    return (
      <>
        <ClickToComponent />
        <UiLocalizationProvider>
          <UsewebTheme>
            <Story />
          </UsewebTheme>
        </UiLocalizationProvider>
      </>
    )
  },
]

export const tags = isProd ? ['autodocs'] : []
