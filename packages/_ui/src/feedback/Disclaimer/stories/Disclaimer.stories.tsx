//https://storybook.js.org/docs/react/writing-docs/docs-page
import React from 'react'

import Disclaimer, { type DisclaimerProps } from '../src/index'

const defaultArgs: DisclaimerProps = {
  id: 'disclaimer',
  disclaimer:
    'disclaimer ajdfklj adfj klaj dflkjak;l dfkja sdkfja;skj dfkajsd fkl;ja;skldjf k;lajs dfkljas dfkljas l;dkfjsdkfjksd fsk dkfjskdjfksjdfk j',
  trigger: <button>trigger</button>,
  popperOptions: {
    placement: 'bottom-start',
  },
}

export default {
  title: 'feedback/Disclaimer',
  args: defaultArgs,
}

const Template = (args: DisclaimerProps) => {
  return (
    <>
      <Disclaimer {...args} />
    </>
  )
}

export const Default = {
  render: (args) => {
    return <Template {...args} />
  },
}

// const variantArgs: DisclaimerProps = {
//  name: 'World',
// }

// export const Variant = {
//  ...Default,
//  args: variantArgs
// }
