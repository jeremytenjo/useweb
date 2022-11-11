import React from 'react'
import MuiButton from '@useweb/ui/Button'
import UsewebText from '@useweb/ui/Text'

export default function Button() {
  return (
    <Wrapper>
      <LabelText />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <MuiButton
      data-id='Button'
      sx={{
        display: 'grid',
        width: '141px',
        height: '45px',
        color: 'rgba(154, 252, 205, 1)',
        backgroundColor: 'rgba(154, 252, 205, 1)',
        borderRadius: '20px',
        gridAutoFlow: 'column',
        gridGap: '10px',
        justifyContent: 'center',
        alignItems: 'center',
        paddingLeft: '20px',
        paddingRight: '20px',
        paddingTop: '13px',
        paddingBottom: '13px',
      }}
      name='button'
    >
      {children}
    </MuiButton>
  )
}

const LabelText = () => {
  return (
    <UsewebText
      text={'Start Creating'}
      sx={{
        color: 'rgba(0, 31, 69, 1)',
        backgroundColor: 'rgba(0, 31, 69, 1)',
        fontWeight: 500,
        fontSize: 16,
        textAlign: 'TOP',
        fontFamily: 'Roboto',
        lineHeight: '18.75px',
      }}
    />
  )
}
