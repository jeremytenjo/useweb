import React from 'react'
import UsewebBox from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

import CloseButtonIcon from '../../../../../../icons/CloseButton/CloseButton'

export default function Header() {
  return (
    <Wrapper>
      <TitleText />
      <CloseButtonIcon
        sx={{ width: '12px', height: '12px', color: 'rgba(4, 15, 5, 1)' }}
        viewBox='0 0 12 12'
      />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebBox
      data-id='Header'
      sx={{
        display: 'grid',
        width: '100%',
        height: '40px',
        borderWidth: '1px',
        borderBottom: '2px solid rgba(249, 249, 249, 1)',
        borderBottomStyle: 'solid',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'column',
        gridGap: '10px',
      }}
    >
      {children}
    </UsewebBox>
  )
}

const TitleText = () => {
  return (
    <UsewebText
      text={`Title`}
      sx={{
        color: 'rgba(4, 15, 5, 1)',
        fontWeight: 600,
        fontSize: 16,
        fontFamily: 'Inter',
        lineHeight: '19.363636016845703px',
        textAlign: 'left',
      }}
    />
  )
}
