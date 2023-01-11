import React from 'react'
import Link from '@useweb/ui/Link'
import Text from '@useweb/ui/Text'

export type NavLinksProps = any

export default function NavLinks() {
  return (
    <Wrapper>
      <Text
        text={`Home`}
        sx={{
          color: 'rgba(255, 255, 255, 1)',
          fontWeight: 500,
          fontSize: 16,
          lineHeight: '18.75px',
          textAlign: 'center',
        }}
      />

      <Text
        text={`About`}
        sx={{
          color: 'rgba(255, 255, 255, 1)',
          fontWeight: 500,
          fontSize: 16,
          lineHeight: '18.75px',
          textAlign: 'center',
        }}
      />

      <Text
        text={`Student Games`}
        sx={{
          color: 'rgba(255, 255, 255, 1)',
          fontWeight: 500,
          fontSize: 16,
          lineHeight: '18.75px',
          textAlign: 'center',
        }}
      />

      <Text
        text={`Pricing`}
        sx={{
          color: 'rgba(255, 255, 255, 1)',
          fontWeight: 500,
          fontSize: 16,
          lineHeight: '18.75px',
          textAlign: 'center',
        }}
      />

      <Text
        text={`Support`}
        sx={{
          color: 'rgba(255, 255, 255, 1)',
          fontWeight: 500,
          fontSize: 16,
          lineHeight: '18.75px',
          textAlign: 'center',
        }}
      />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Link
      data-id='NavLinks'
      sx={{
        display: 'grid',
        width: '387px',
        height: '19px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'column',
        gridGap: '20px',
        alignItems: 'center',
        alignContent: 'center',
      }}
      href='/nav s'
    >
      {children}
    </Link>
  )
}
