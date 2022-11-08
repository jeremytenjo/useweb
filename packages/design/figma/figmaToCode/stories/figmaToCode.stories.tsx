//https://storybook.js.org/docs/react/writing-docs/docs-page
import React from 'react'

import FeedbackForm from './generatedComponents/FeedbackForm/FeedbackForm'

export default {
  title: 'design/FigmaToCode',
}

export const Default = {
  render: () => {
    return <FeedbackForm />
  },
}

// const variantArgs: FeedbackFormProps = {
//  name: 'World',
// }

// export const Variant = {
//  ...Default,
//  args: variantArgs
// }
