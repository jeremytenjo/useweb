import React from 'react'

import { UiLocalizationProvider } from '../../packages/_ui/src/input/forms/fields/DatePicker/src'

import UsewebTheme from './theme/usewebTheme'

export const parameters = {
  controls: {
    matchers: {
      color: /(background|color)$/i,
      date: /Date$/,
    },
  },
  options: {
    storySort: {
      order: ['Introduction', '*'],
    },
  },
}

export const decorators = [
  (Story) => {
    return (
      <>
        <UiLocalizationProvider>
          <UsewebTheme>
            <Story />
          </UsewebTheme>
        </UiLocalizationProvider>
      </>
    )
  },
]
