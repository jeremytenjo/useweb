import React from 'react'
import UsewebBox from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

export default function CarsDatePicker() {
  return (
    <Wrapper>
      <DatePickerText />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebBox data-id='CarsDatePicker' sx={{}}>
      {children}
    </UsewebBox>
  )
}

const DatePickerText = () => {
  return <UsewebText text={`date picker`} sx={{}} />
}
