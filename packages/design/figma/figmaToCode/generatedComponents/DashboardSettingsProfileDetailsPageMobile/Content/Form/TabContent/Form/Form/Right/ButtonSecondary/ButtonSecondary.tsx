import React from 'react'
import MuiButton from '@useweb/ui/Button'
import UsewebText from '@useweb/ui/Text'

export default function ButtonSecondary() {
  return (
    <Wrapper>
      <LabelText />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <MuiButton
      data-id='ButtonSecondary'
      sx={{
        display: 'grid',
        width: '120px',
        height: '32px',
        background:
          'linear-gradient(0deg, rgba(0, 56, 125, 1) 0%, rgba(0, 56, 125, 0) 100%)',
        borderRadius: '8px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'column',
        gridGap: '8px',
        paddingLeft: '16px',
        paddingRight: '16px',
        paddingTop: '6px',
        paddingBottom: '6px',
      }}
      name='button secondary'
    >
      {children}
    </MuiButton>
  )
}

const LabelText = () => {
  return (
    <UsewebText
      text={'Upload photo'}
      sx={{
        color: 'rgba(255, 255, 255, 1)',
        fontWeight: 500,
        fontSize: 13.933016777038574,
        fontFamily: 'Fira Sans',
        lineHeight: '19.90431022644043px',
        textAlign: 'left',
      }}
    />
  )
}
