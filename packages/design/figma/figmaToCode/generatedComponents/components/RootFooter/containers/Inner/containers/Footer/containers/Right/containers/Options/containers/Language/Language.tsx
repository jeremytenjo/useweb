import React from 'react'
import UsewebBox from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

import LanguageIcon from '../../../../../../../../../../../../icons/Language/Language'

export default function Language() {
  return (
    <Wrapper>
      <LanguageIcon
        sx={{ width: '14.22px', height: '14.22px', color: 'rgba(116, 118, 126, 1)' }}
        viewBox='0 0 14.22216796875 14.22216796875'
      />
      <EnglishText />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebBox
      data-id='Language'
      sx={{
        display: 'grid',
        width: '70.22px',
        height: '37px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'column',
        gridGap: '8px',
        alignItems: 'center',
        alignContent: 'center',
        paddingTop: '8px',
        paddingBottom: '8px',
      }}
    >
      {children}
    </UsewebBox>
  )
}

const EnglishText = () => {
  return (
    <UsewebText
      text={`English`}
      sx={{
        color: 'rgba(116, 118, 126, 1)',
        fontWeight: 700,
        fontSize: 13,
        fontFamily: 'Inter',
        lineHeight: '21px',
        textAlign: 'center',
      }}
    />
  )
}
