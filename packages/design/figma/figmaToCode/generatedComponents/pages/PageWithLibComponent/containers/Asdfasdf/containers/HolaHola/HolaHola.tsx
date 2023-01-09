import React from 'react'
import UsewebBox from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

export type HolaHolaProps = any

export default function HolaHola() {
  return (
    <Wrapper>
      <Hola2Text />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebBox
      data-id='HolaHola'
      sx={{
        display: 'grid',
        alignContent: 'start',
        width: '100%',
        height: '94px',
        color: 'rgba(85, 65, 205, 1)',
        backgroundColor: 'rgba(85, 65, 205, 1)',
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

const Hola2Text = () => {
  return (
    <UsewebText
      text={`Hola2`}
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
