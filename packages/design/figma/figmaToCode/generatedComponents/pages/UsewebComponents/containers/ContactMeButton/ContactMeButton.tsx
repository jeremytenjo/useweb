import React from 'react'
import UsewebButton from '@useweb/ui/Button'
import UsewebText from '@useweb/ui/Text'

export type ContactMeButtonProps = any

export default function ContactMeButton() {
  return (
    <Wrapper>
      <ContactMeText />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebButton
      data-id='ContactMeButton'
      sx={{
        display: 'grid',
        width: '350px',
        height: '34px',
        color: 'rgba(210, 255, 228, 1)',
        backgroundColor: 'rgba(210, 255, 228, 1)',
        borderRadius: '10px',
        gridAutoFlow: 'column',
        gridGap: '10px',
        alignItems: 'center',
        alignContent: 'center',
        justifyContent: 'center',
        paddingLeft: '19px',
        paddingTop: '0px',
        paddingBottom: '0px',
        paddingRight: '19px',
      }}
      name='contact me button'
    >
      {children}
    </UsewebButton>
  )
}

const ContactMeText = () => {
  return (
    <UsewebText
      text={`Contact Me`}
      sx={{
        color: 'rgba(0, 136, 55, 1)',
        fontWeight: 700,
        fontSize: 13,
        lineHeight: '15.732954025268555px',
        textAlign: 'center',
      }}
    />
  )
}
