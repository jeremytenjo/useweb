import React from 'react'
import UsewebBox from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

export default function BannerImage() {
  return (
    <Wrapper>
      <Overlay />
      <TitleText />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebBox data-id='BannerImage' sx={{}}>
      {children}
    </UsewebBox>
  )
}

const Overlay = () => {
  return <UsewebBox data-id='Overlay' sx={{}}></UsewebBox>
}
const TitleText = () => {
  return <UsewebText text={`Gaming`} sx={{}} />
}
