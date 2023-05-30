import React from 'react'
import Box from '@useweb/ui/Box'
import TextField from '@useweb/ui/TextField'

export type TextareaProps = any

export default function Textarea() {
  return (
    <Wrapper>
      <TextField name='Textarea0' placeholder='Textarea0' multiline />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Textarea'
      sx={{
        display: 'grid',
        alignContent: 'start',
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
    </Box>
  )
}
