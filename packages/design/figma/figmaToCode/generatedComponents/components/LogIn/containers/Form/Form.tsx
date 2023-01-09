import React from 'react'
import UsewebForm from '@useweb/ui/Form'
import UsewebButton from '@useweb/ui/Button'

import Email from './containers/Email/Email'
import Password from './containers/Password/Password'

export type FormProps = any

export default function Form() {
  return (
    <Wrapper>
      <Email />
      <Password />
      <UsewebButton name='Buttons'>Continue</UsewebButton>
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebForm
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
      onSubmit={(formProps) => console.log(formProps)}
    >
      {children}
    </UsewebForm>
  )
}
