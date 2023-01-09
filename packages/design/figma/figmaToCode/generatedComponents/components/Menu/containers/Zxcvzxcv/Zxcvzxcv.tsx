import React from 'react'
import UsewebBox from '@useweb/ui/Box'

import IconLabel from './containers/IconLabel/IconLabel'

export type ZxcvzxcvProps = any

export default function Zxcvzxcv() {
  return (
    <Wrapper>
      <IconLabel />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebBox
      data-id='Zxcvzxcv'
      sx={{
        display: 'grid',
        width: '260px',
        height: '34px',
        color: 'rgba(255, 255, 255, 1)',
        backgroundColor: 'rgba(255, 255, 255, 1)',
        borderRadius: '6px',
        gridAutoFlow: 'column',
        alignItems: 'center',
        alignContent: 'center',
        paddingLeft: '32px',
        paddingTop: '0px',
        paddingBottom: '0px',
        paddingRight: '32px',
      }}
    >
      {children}
    </UsewebBox>
  )
}
