import React from 'react'
import UsewebButton from '@useweb/ui/Button'
import UsewebText from '@useweb/ui/Text'

export type MakeOfferButtonProps = any

export default function MakeOfferButton() {
  return (
    <Wrapper>
      <MakeOfferText />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebButton
      data-id='MakeOfferButton'
      sx={{
        display: 'grid',
        width: '108px',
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
        paddingRight: '19px',
        paddingTop: '9px',
        paddingBottom: '9px',
      }}
      name='make offer button'
    >
      {children}
    </UsewebButton>
  )
}

const MakeOfferText = () => {
  return (
    <UsewebText
      text={`Make offer`}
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
