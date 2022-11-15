import React from 'react'
import MuiButton from '@useweb/ui/Button'
import UsewebText from '@useweb/ui/Text'

export default function Button() {
  return (
    <Wrapper>
      <LabelText0 />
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
        alignItems: 'center',
        alignContent: 'center',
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

const LabelText0 = () => {
  return (
    <UsewebText
      text={'Start Creating'}
      sx={{
        color: 'rgba(0, 31, 69, 1)',
        fontWeight: 500,
        fontSize: 16,
        fontFamily: 'Roboto',
        lineHeight: '18.75px',
        textAlign: 'center',
      }}
    />
  )
}
