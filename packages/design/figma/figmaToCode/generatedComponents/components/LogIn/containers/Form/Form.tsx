import React from 'react'
import Form from '@useweb/ui/Form'
import Button from '@useweb/ui/Button'

import Email from './containers/Email/Email'
import Password from './containers/Password/Password'

export type FormProps = any

export default function Form() {
  return (
    <Wrapper>
      <Email />
      <Password />
      <Button name='Buttons'>Continue</Button>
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
        width: '250px',
        height: '223px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '20px',
      }}
      onSubmit={(formProps) => {
        return console.log(formProps)
      }}
    >
      {children}
    </Form>
  )
}
