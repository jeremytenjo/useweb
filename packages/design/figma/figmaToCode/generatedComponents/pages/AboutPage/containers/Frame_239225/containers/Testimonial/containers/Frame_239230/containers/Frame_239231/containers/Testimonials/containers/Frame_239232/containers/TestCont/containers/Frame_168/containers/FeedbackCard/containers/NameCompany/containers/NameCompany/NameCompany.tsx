import React from 'react'
import UsewebBox from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

export type NameCompanyProps = any

export default function NameCompany() {
  return (
    <Wrapper>
      <EstherHillsText />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebBox
      data-id='NameCompany'
      sx={{
        display: 'grid',
        alignContent: 'start',
        width: '126px',
        height: '30px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '4px',
      }}
    >
      {children}
    </UsewebBox>
  )
}

const EstherHillsText = () => {
  return (
    <UsewebText
      text={`Emma Willa`}
      sx={{
        color: 'rgba(24, 45, 153, 1)',
        fontWeight: 800,
        fontSize: 20,
        lineHeight: '30px',
        textAlign: 'left',
      }}
    />
  )
}
