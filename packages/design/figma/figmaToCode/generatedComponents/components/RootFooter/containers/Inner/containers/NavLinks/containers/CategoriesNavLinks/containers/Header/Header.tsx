import React from 'react'
import UsewebBox from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

export default function Header() {
  return (
    <Wrapper>
      <CategoriesText />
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
        height: '23px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'column',
        gridGap: '10px',
      }}
    >
      {children}
    </UsewebBox>
  )
}

const CategoriesText = () => {
  return (
    <UsewebText
      text={`Categories`}
      sx={{
        color: 'rgba(64, 65, 69, 1)',
        fontWeight: 700,
        fontSize: 16,
        fontFamily: 'Inter',
        lineHeight: '22.399999618530273px',
        textAlign: 'left',
      }}
    />
  )
}
