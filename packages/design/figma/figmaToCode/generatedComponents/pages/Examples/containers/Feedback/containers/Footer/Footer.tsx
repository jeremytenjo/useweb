import React from 'react'
import UsewebBox from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

export type FooterProps = any

export default function Footer() {
  return (
    <Wrapper>
      <WidgetByFirstClassFeText />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebBox
      data-id='Footer'
      sx={{
        display: 'grid',
        width: '100%',
        height: '31px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'column',
        gridGap: '4px',
        alignItems: 'center',
        alignContent: 'center',
        justifyContent: 'center',
        paddingLeft: '51px',
        paddingTop: '0px',
        paddingBottom: '0px',
        paddingRight: '51px',
      }}
    >
      {children}
    </UsewebBox>
  )
}

const WidgetByFirstClassFeText = () => {
  return (
    <UsewebText
      text={`Widget by First Class Feedback`}
      sx={{
        color: 'rgba(0, 0, 0, 1)',
        fontWeight: 400,
        fontSize: 10,
        lineHeight: '16.25px',
        textAlign: 'center',
      }}
    />
  )
}
