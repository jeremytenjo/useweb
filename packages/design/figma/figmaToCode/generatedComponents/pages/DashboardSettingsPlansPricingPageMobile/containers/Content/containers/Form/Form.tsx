import React from 'react'
import UsewebForm from '@useweb/ui/Form'

import TabContent from './containers/TabContent/TabContent'

export type FormProps = any

export default function Form() {
  return (
    <Wrapper>
      <TabContent />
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
        height: '1468.12px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '10px',
      }}
      onSubmit={(formProps) => console.log(formProps)}
    >
      {children}
    </UsewebForm>
  )
}
