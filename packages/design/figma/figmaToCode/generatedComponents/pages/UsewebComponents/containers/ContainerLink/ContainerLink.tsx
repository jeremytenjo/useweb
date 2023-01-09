import React from 'react'
import UsewebLink from '@useweb/ui/Link'
import UsewebText from '@useweb/ui/Text'

export type ContainerLinkProps = any

export default function ContainerLink() {
  return (
    <Wrapper>
      <OpenContactPageText />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebLink
      data-id='ContainerLink'
      sx={{
        display: 'grid',
        width: '350px',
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
        paddingTop: '0px',
        paddingBottom: '0px',
        paddingRight: '19px',
      }}
      href='/container '
    >
      {children}
    </UsewebLink>
  )
}

const OpenContactPageText = () => {
  return (
    <UsewebText
      text={`Open contact page`}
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
