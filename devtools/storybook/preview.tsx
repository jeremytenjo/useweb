import { definePreview } from '@storybook/nextjs-vite'

import { UiLocalizationProvider } from '../../packages/_ui/src/input/forms/fields/DatePicker/src'

import UsewebTheme from './theme/usewebTheme'

export default definePreview<[]>({
  parameters: {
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
  },
  decorators: [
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
  ],
})
