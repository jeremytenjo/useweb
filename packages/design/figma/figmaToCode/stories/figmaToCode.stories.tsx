//https://storybook.js.org/docs/react/writing-docs/docs-page
import React from 'react'
import PixelPerfect from '@useweb/pixel-perfect'

import FeedbackForm from './generatedComponents/Page1/FeedbackForm/FeedbackForm'
import FeedbackFormScreenshot from './screenshots/FeedbackFormScreenshot.png'

export default {
  title: 'design/FigmaToCode',
}

export const Default = {
  render: () => {
    return (
      <>
        <PixelPerfect
          assets={[
            {
              width: 0,
              url: FeedbackFormScreenshot,
            },
          ]}
        />
        <FeedbackForm />
      </>
    )
  },
}

// const variantArgs: FeedbackFormProps = {
//  name: 'World',
// }

// export const Variant = {
//  ...Default,
//  args: variantArgs
// }
