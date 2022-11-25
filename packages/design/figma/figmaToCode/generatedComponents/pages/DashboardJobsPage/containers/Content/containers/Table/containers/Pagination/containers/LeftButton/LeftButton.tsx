import React from 'react'
import MuiButton from '@useweb/ui/Button'

import ArrowLineLeft2 from './containers/ArrowLineLeft2/ArrowLineLeft2'

export default function LeftButton() {
  return (
    <Wrapper>
      <ArrowLineLeft2 />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <MuiButton
      data-id='LeftButton'
      sx={{
        display: 'grid',
        width: '28px',
        height: '28px',
        borderRadius: '8px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'column',
        gridGap: '4px',
        alignItems: 'center',
        alignContent: 'center',
        paddingLeft: '4px',
        paddingTop: '0px',
        paddingBottom: '0px',
        paddingRight: '4px',
      }}
      name='left button'
    >
      {children}
    </MuiButton>
  )
}
