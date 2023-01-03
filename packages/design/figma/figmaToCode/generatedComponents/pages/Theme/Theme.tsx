import React from 'react'
import UsewebBox from '@useweb/ui/Box'

export default function Theme() {
  return (
    <Wrapper>
      <Rectangle_708 />
      <Rectangle_710 />
      <Rectangle_709 />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebBox data-id='Theme' sx={{}}>
      {children}
    </UsewebBox>
  )
}

const Rectangle_708 = () => {
  return <UsewebBox data-id='Rectangle_708' sx={{}}></UsewebBox>
}
const Rectangle_710 = () => {
  return <UsewebBox data-id='Rectangle_710' sx={{}}></UsewebBox>
}
const Rectangle_709 = () => {
  return <UsewebBox data-id='Rectangle_709' sx={{}}></UsewebBox>
}
