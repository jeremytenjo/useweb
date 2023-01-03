import React from 'react'
import UsewebBox from '@useweb/ui/Box'
import UsewebSelect from '@useweb/ui/Select'

import RightCarotIcon from '../../icons/RightCarot/RightCarot'

export default function Dropdown() {
  return (
    <Wrapper>
      <UsewebSelect name='' label='' options={[{ value: 'option', label: 'Option 1' }]} />
      <RightCarotIcon sx={{}} viewBox='0 0 3.5487060546875 7.919921875' />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebBox data-id='Dropdown' sx={{}}>
      {children}
    </UsewebBox>
  )
}
