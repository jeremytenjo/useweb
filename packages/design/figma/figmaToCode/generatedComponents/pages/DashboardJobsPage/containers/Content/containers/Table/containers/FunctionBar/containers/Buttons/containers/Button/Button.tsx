import React from 'react'
import MuiButton from '@useweb/ui/Button'

import DotsThreeOutlineVertical2 from './containers/DotsThreeOutlineVertical2/DotsThreeOutlineVertical2'

export default function Button() {
  return (
    <Wrapper>
      <DotsThreeOutlineVertical2 />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <MuiButton
      data-id='Button'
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
      name='button'
    >
      {children}
    </MuiButton>
  )
}
