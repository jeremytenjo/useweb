import React from 'react'
import UsewebBox from '@useweb/ui/Box'
import UsewebTextField from '@useweb/ui/TextField'

export type TextareaProps = any

export default function Textarea() {
  return (
    <Wrapper>
      <UsewebTextField name='Textarea0' placeholder='Textarea0' multine />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebBox
      data-id='Textarea'
      sx={{
        display: 'grid',
        alignContent: 'start',
        width: '183px',
        height: '36px',
        color: 'rgba(255, 255, 255, 1)',
        backgroundColor: 'rgba(255, 255, 255, 1)',
        gridAutoFlow: 'row',
        gridGap: '10px',
        paddingLeft: '10px',
        paddingRight: '115px',
        paddingTop: '10px',
        paddingBottom: '10px',
      }}
    >
      {children}
    </UsewebBox>
  )
}
