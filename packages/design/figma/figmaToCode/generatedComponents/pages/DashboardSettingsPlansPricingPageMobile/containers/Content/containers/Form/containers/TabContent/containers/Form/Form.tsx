import React from 'react'
import UsewebForm from '@useweb/ui/Form'

import Form0 from './containers/Form/Form'

export default function Form() {
  return (
    <Wrapper>
      <Form0 />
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
        width: '100%',
        height: '1395.89px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '17.238162994384766px',
      }}
      onSubmit={(formProps) => console.log(formProps)}
    >
      {children}
    </UsewebForm>
  )
}
