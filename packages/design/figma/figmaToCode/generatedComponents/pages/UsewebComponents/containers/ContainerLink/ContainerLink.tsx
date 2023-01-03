import React from 'react'
import UsewebLink from '@useweb/ui/Link'
import UsewebText from '@useweb/ui/Text'

export default function ContainerLink() {
  return (
    <Wrapper>
      <OpenContactPageText />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebLink data-id='ContainerLink' sx={{}} href='/container '>
      {children}
    </UsewebLink>
  )
}

const OpenContactPageText = () => {
  return <UsewebText text={`Open contact page`} sx={{}} />
}
