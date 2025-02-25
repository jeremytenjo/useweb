import React from 'react'
import Form from '@useweb/ui/Form'

export type FormProps = any

export default function Form() {
  return (
    <Wrapper>
      <Form />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Form
      data-id='Form'
      sx={{
        display: 'grid',
        alignContent: 'start',
        width: '100%',
        height: '1395.89px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '17.238162994384766px',
      }}
      onSubmit={(formProps) => {
        return console.log(formProps)
      }}
    >
      {children}
    </Form>
  )
}
