import React from 'react'
import UsewebBox from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

export type CarsDatePickerProps = any

export default function CarsDatePicker() {
  return (
    <Wrapper>
      <DatePickerText />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebBox
      data-id='CarsDatePicker'
      sx={{
        display: 'grid',
        alignContent: 'start',
        width: '94px',
        height: '36px',
        color: 'rgba(255, 255, 255, 1)',
        backgroundColor: 'rgba(255, 255, 255, 1)',
        gridAutoFlow: 'row',
        gridGap: '10px',
        paddingLeft: '10px',
        paddingRight: '10px',
        paddingTop: '10px',
        paddingBottom: '10px',
      }}
    >
      {children}
    </UsewebBox>
  )
}

const DatePickerText = () => {
  return (
    <UsewebText
      text={`date picker`}
      sx={{
        color: 'rgba(0, 0, 0, 1)',
        fontWeight: 400,
        fontSize: 13,
        lineHeight: '15.732954025268555px',
        textAlign: 'left',
      }}
    />
  )
}
