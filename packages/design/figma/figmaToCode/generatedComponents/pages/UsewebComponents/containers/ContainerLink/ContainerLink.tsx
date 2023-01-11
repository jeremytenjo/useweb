import React from 'react'
import Link from '@useweb/ui/Link'
import Text from '@useweb/ui/Text'

export type ContainerLinkProps = any

export default function ContainerLink() {
  return (
    <Wrapper>
      <Text
        text={`Open contact page`}
        sx={{
          color: 'rgba(0, 136, 55, 1)',
          fontWeight: 700,
          fontSize: 13,
          lineHeight: '15.732954025268555px',
          textAlign: 'center',
        }}
      />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Link
      data-id='ContainerLink'
      sx={{
        display: 'grid',
        width: '350px',
        height: '34px',
        backgroundColor: 'rgba(210, 255, 228, 1)',
        borderRadius: '10px',
        gridAutoFlow: 'column',
        gridGap: '10px',
        alignItems: 'center',
        alignContent: 'center',
        justifyContent: 'center',
        paddingLeft: '19px',
        paddingTop: '0px',
        paddingBottom: '0px',
        paddingRight: '19px',
      }}
      href='/container '
    >
      {children}
    </Link>
  )
}
