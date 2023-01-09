import React from 'react'
import UsewebBox from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

import CaretDownIcon from '../../../../icons/CaretDown/CaretDown'

export type VehiclesDropdownProps = any

export default function VehiclesDropdown() {
  return (
    <Wrapper>
      <VehiclesText />
      <CaretDownIcon
        sx={{ width: '12px', height: '7.41px', color: 'rgba(94, 94, 94, 1)' }}
        viewBox='0 0 12 7.40997314453125'
      />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebBox
      data-id='VehiclesDropdown'
      sx={{
        display: 'grid',
        width: '107px',
        height: '40px',
        color: 'rgba(255, 255, 255, 1)',
        backgroundColor: 'rgba(255, 255, 255, 1)',
        borderWidth: '1px',
        borderStyle: 'solid',
        borderColor: 'rgba(231, 231, 231, 1)',
        borderRadius: '8px',
        gridAutoFlow: 'column',
        alignItems: 'center',
        alignContent: 'center',
        justifyContent: 'space-between',
        paddingLeft: '10px',
        paddingTop: '0px',
        paddingBottom: '0px',
        paddingRight: '10px',
      }}
    >
      {children}
    </UsewebBox>
  )
}

const VehiclesText = () => {
  return (
    <UsewebText
      text={`Vehicles`}
      sx={{
        color: 'rgba(0, 0, 0, 1)',
        fontWeight: 400,
        fontSize: 13,
        lineHeight: '20px',
        textAlign: 'left',
      }}
    />
  )
}
