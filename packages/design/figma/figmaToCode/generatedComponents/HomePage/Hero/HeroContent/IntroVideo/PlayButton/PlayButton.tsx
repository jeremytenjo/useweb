import React from 'react'
import MuiButton from '@useweb/ui/Button'

import VectorIcon from './Vector/Vector'

export default function PlayButton() {
  return (
    <Wrapper>
      <VectorIcon sx={{ width: '68px', height: '68px' }} viewBox='0 0 68 68' />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <MuiButton
      data-id='PlayButton'
      sx={{
        display: 'grid',
        width: '78px',
        height: '78px',
        color: 'rgba(255, 255, 255, 1)',
        backgroundColor: 'rgba(255, 255, 255, 1)',
        borderRadius: '94px',
        gridAutoFlow: 'row',
        gridGap: '10px',
        justifyContent: 'center',
        alignContent: 'start',
        paddingLeft: '5px',
        paddingRight: '5px',
        paddingTop: '5px',
        paddingBottom: '5px',
      }}
      name='play button'
    >
      {children}
    </MuiButton>
  )
}
