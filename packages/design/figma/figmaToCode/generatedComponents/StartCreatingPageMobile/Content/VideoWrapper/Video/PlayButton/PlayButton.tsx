import React from 'react'
import MuiButton from '@useweb/ui/Button'

import VectorIcon from './Vector/Vector'

export default function PlayButton() {
  return (
    <Wrapper>
      <VectorIcon
        sx={{ width: '47.78px', height: '47.78px' }}
        viewBox='0 0 47.779296875 47.779296875'
      />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <MuiButton
      data-id='PlayButton'
      sx={{
        display: 'grid',
        width: '56px',
        height: '56px',
        color: 'rgba(255, 255, 255, 1)',
        backgroundColor: 'rgba(255, 255, 255, 1)',
        borderRadius: '94px',
        gridAutoFlow: 'row',
        gridGap: '10px',
        justifyContent: 'center',
        alignContent: 'start',
        paddingLeft: '5px',
        paddingTop: '0px',
        paddingBottom: '0px',
        paddingRight: '5px',
      }}
      name='play button'
    >
      {children}
    </MuiButton>
  )
}
