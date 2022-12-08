import React from 'react'
import MuiButton from '@useweb/ui/Button'
import UsewebText from '@useweb/ui/Text'

export default function ShowMoreButton() {
  return (
    <Wrapper>
      <ShowMoreGamingCreatoText />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <MuiButton
      data-id='ShowMoreButton'
      sx={{
        display: 'grid',
        width: '268px',
        height: '47px',
        borderRadius: '10px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'column',
        gridGap: '10px',
        alignItems: 'center',
        alignContent: 'center',
        justifyContent: 'center',
        paddingLeft: '31px',
        paddingRight: '31px',
        paddingTop: '13px',
        paddingBottom: '13px',
      }}
      name='show more button'
    >
      {children}
    </MuiButton>
  )
}

const ShowMoreGamingCreatoText = () => {
  return (
    <UsewebText
      text={`Show more gaming creators`}
      sx={{
        color: 'rgba(10, 84, 40, 1)',
        fontWeight: 700,
        fontSize: 14,
        fontFamily: 'Poppins',
        lineHeight: '21px',
        textAlign: 'center',
      }}
    />
  )
}
