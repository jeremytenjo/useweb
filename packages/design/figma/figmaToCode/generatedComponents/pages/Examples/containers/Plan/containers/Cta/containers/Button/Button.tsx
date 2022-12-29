import React from 'react'
import UsewebButton from '@useweb/ui/Button'
import UsewebText from '@useweb/ui/Text'

export default function Button() {
  return (
    <Wrapper>
      <Button0Text />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebButton
      data-id='Button'
      sx={{
        display: 'grid',
        width: '100%',
        height: '33px',
        color: 'rgba(255, 187, 187, 1)',
        backgroundColor: 'rgba(255, 187, 187, 1)',
        borderRadius: '6.409999847412109px',
        gridAutoFlow: 'column',
        gridGap: '10px',
        alignItems: 'center',
        alignContent: 'center',
        justifyContent: 'center',
        paddingLeft: '69px',
        paddingTop: '0px',
        paddingBottom: '0px',
        paddingRight: '69px',
      }}
      name='button'
    >
      {children}
    </UsewebButton>
  )
}

const Button0Text = () => {
  return (
    <UsewebText
      text={`Cancel Plan`}
      sx={{
        color: 'rgba(58, 0, 0, 1)',
        fontWeight: 500,
        fontSize: 12.0667142868042,
        fontFamily: 'Poppins',
        lineHeight: '20.78873062133789px',
        textAlign: 'left',
      }}
    />
  )
}
