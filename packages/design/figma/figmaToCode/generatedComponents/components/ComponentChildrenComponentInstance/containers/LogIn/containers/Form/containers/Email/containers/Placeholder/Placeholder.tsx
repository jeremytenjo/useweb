import React from 'react'
import UsewebBox from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

import CheckIcon from '../../../../../../../../../../icons/Check/Check'

export type PlaceholderProps = any

export default function Placeholder() {
  return (
    <Wrapper>
      <HolaSoytianTechText />
      <CheckIcon
        sx={{ width: '13.33px', height: '13.33px', color: 'rgba(100, 198, 97, 1)' }}
        viewBox='0 0 13.33331298828125 13.333251953125'
      />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebBox
      data-id='Placeholder'
      sx={{
        display: 'grid',
        width: '100%',
        height: '42px',
        color: 'rgba(255, 255, 255, 1)',
        backgroundColor: 'rgba(255, 255, 255, 1)',
        borderWidth: '1px',
        borderStyle: 'solid',
        borderColor: 'rgba(100, 198, 97, 1)',
        borderRadius: '8px',
        gridAutoFlow: 'column',
        alignItems: 'center',
        alignContent: 'center',
        justifyContent: 'space-between',
        paddingLeft: '14px',
        paddingTop: '0px',
        paddingBottom: '0px',
        paddingRight: '14px',
      }}
    >
      {children}
    </UsewebBox>
  )
}

const HolaSoytianTechText = () => {
  return (
    <UsewebText
      text={`hola@soytian.tech`}
      sx={{
        color: 'rgba(144, 144, 144, 1)',
        fontWeight: 100,
        fontSize: 14,
        lineHeight: '14px',
        textAlign: 'left',
      }}
    />
  )
}
