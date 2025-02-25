import React from 'react'
import Form from '@useweb/ui/Form'

import Header from './containers/Header/Header'
import ChooseYourPlan from './containers/ChooseYourPlan/ChooseYourPlan'

export type FormProps = any

export default function Form() {
  return (
    <Wrapper>
      <Header />
      <ChooseYourPlan />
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
        gridGap: '21.547704696655273px',
        justifyContent: 'center',
        justifyItems: 'center',
      }}
      onSubmit={(formProps) => {
        return console.log(formProps)
      }}
    >
      {children}
    </Form>
  )
}
