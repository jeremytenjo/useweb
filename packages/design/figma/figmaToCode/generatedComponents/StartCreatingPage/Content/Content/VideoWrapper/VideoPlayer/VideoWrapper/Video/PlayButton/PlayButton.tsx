import React from 'react'
import MuiButton from '@useweb/ui/Button'

import VectorIcon from './Vector/Vector'

export default function PlayButton() {
  return (
    <Wrapper>
      <VectorIcon
        sx={{ width: '52.05px', height: '52.05px' }}
        viewBox='0 0 52.04541015625 52.04541015625'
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
        width: '61px',
        height: '61px',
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
