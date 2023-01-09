import React from 'react'
import UsewebBox from '@useweb/ui/Box'

import OtherCenterHello from './containers/OtherCenterHello/OtherCenterHello'

export type OtherProps = any

export default function Other() {
  return (
    <Wrapper>
      <OtherCenterHello />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebBox
      data-id='Other'
      sx={{
        display: 'grid',
        width: '89px',
        height: '111px',
        color: 'rgba(247, 250, 252, 1)',
        backgroundColor: 'rgba(247, 250, 252, 1)',
        borderRadius: '10px',
        gridAutoFlow: 'column',
        gridGap: '10px',
        alignItems: 'center',
        alignContent: 'center',
        justifyContent: 'center',
        paddingLeft: '27px',
        paddingRight: '27px',
      }}
    >
      {children}
    </UsewebBox>
  )
}
