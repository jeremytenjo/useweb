import React from 'react'
import UsewebBox from '@useweb/ui/Box'
import UsewebDivider from '@useweb/ui/Divider'

export type DividerProps = any

export default function Divider() {
  return (
    <Wrapper>
      <UsewebDivider />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebBox
      data-id='Divider'
      sx={{
        display: 'grid',
        alignContent: 'start',
        width: '67px',
        height: '36px',
        color: 'rgba(255, 255, 255, 1)',
        backgroundColor: 'rgba(255, 255, 255, 1)',
        gridAutoFlow: 'row',
        gridGap: '10px',
        paddingLeft: '10px',
        paddingRight: '10px',
        paddingTop: '10px',
        paddingBottom: '10px',
      }}
    >
      {children}
    </UsewebBox>
  )
}
