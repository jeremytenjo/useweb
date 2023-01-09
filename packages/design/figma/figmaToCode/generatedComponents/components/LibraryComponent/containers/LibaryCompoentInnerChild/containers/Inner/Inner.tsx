import React from 'react'
import UsewebBox from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

export type InnerProps = any

export default function Inner() {
  return (
    <Wrapper>
      <HolaText />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebBox
      data-id='Inner'
      sx={{
        display: 'grid',
        alignContent: 'start',
        width: '100%',
        height: '94px',
        color: 'rgba(205, 65, 65, 1)',
        backgroundColor: 'rgba(205, 65, 65, 1)',
        gridAutoFlow: 'row',
        gridGap: '10px',
        justifyContent: 'center',
        justifyItems: 'center',
        paddingLeft: '24px',
        paddingRight: '24px',
        paddingTop: '40px',
        paddingBottom: '40px',
      }}
    >
      {children}
    </UsewebBox>
  )
}

const HolaText = () => {
  return (
    <UsewebText
      text={`Hola`}
      sx={{
        color: 'rgba(255, 255, 255, 1)',
        fontWeight: 400,
        fontSize: 14,
        lineHeight: '14px',
        textAlign: 'left',
      }}
    />
  )
}
