import React from 'react'
import MuiButton from '@useweb/ui/Button'

import VectorIcon from './Vector/Vector'

export default function PlayButton() {
  return (
    <Wrapper>
      <VectorIcon
        sx={{ width: '61.4px', height: '61.4px' }}
        viewBox='0 0 61.3984375 61.3984375'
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
        width: '70.43px',
        height: '70.43px',
        color: 'rgba(255, 255, 255, 1)',
        backgroundColor: 'rgba(255, 255, 255, 1)',
        borderRadius: '84.87445831298828px',
        gridAutoFlow: 'row',
        gridGap: '9.029196739196777px',
        justifyContent: 'center',
        alignContent: 'start',
        paddingLeft: '4.514598369598389px',
        paddingRight: '4.514598369598389px',
        paddingTop: '4.514598369598389px',
        paddingBottom: '4.514598369598389px',
      }}
      name='play button'
    >
      {children}
    </MuiButton>
  )
}
