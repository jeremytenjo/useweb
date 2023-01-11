import React from 'react'
import Box from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

export type HeaderProps = any

export default function Header() {
  return (
    <Wrapper>
      <AnnaSrzandSentYouAMeText />
      <HAgoText />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Header'
      sx={{
        display: 'grid',
        alignContent: 'start',
        width: '100%',
        height: '40px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
      }}
    >
      {children}
    </Box>
  )
}

const AnnaSrzandSentYouAMeText = () => {
  return (
    <UsewebText
      text={`Anna Srzand sent you a message`}
      sx={{
        width: '100%',
        color: 'rgba(0, 0, 0, 1)',
        fontWeight: 500,
        fontSize: 14,
        lineHeight: '20px',
        textAlign: 'left',
      }}
    />
  )
}

const HAgoText = () => {
  return (
    <UsewebText
      text={`3h ago`}
      sx={{
        width: '100%',
        color: 'rgba(94, 94, 94, 1)',
        fontWeight: 400,
        fontSize: 13,
        lineHeight: '20px',
        textAlign: 'left',
      }}
    />
  )
}
