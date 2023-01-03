import React from 'react'
import UsewebBox from '@useweb/ui/Box'

import VectorIcon from '../../../../../../../../../../../../icons/Vector/Vector'
import VectorIcon1 from '../../../../../../../../../../../../icons/Vector/Vector'
import VectorIcon2 from '../../../../../../../../../../../../icons/Vector/Vector'
import VectorIcon3 from '../../../../../../../../../../../../icons/Vector/Vector'
import VectorIcon4 from '../../../../../../../../../../../../icons/Vector/Vector'
import VectorIcon5 from '../../../../../../../../../../../../icons/Vector/Vector'

export default function Gift() {
  return (
    <Wrapper>
      <VectorIcon sx={{}} viewBox='0 0 8 6' />
      <VectorIcon1 sx={{}} viewBox='0 0 9.5 2.5' />
      <VectorIcon2 sx={{}} viewBox='0 0 2.88385009765625 1.498779296875' />
      <VectorIcon3 sx={{}} viewBox='0 0 2.88385009765625 1.498779296875' />
      <VectorIcon4 sx={{}} viewBox='0 0 3.0150146484375 3.071533203125' />
      <VectorIcon5 sx={{}} viewBox='0 0 12 12' />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebBox data-id='Gift' sx={{}}>
      {children}
    </UsewebBox>
  )
}
