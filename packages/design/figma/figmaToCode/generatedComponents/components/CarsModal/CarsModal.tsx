import React, { useState } from 'react'
import UsewebModal from '@useweb/ui/Modal'

import Header from './containers/Header/Header'
import Cta from './containers/Cta/Cta'

export type CarsModalProps = any

export default function CarsModal() {
  return (
    <Wrapper>
      <Header />
      <Cta />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  const [openModal, setOpenModal] = useState(false)
  return (
    <>
      <UsewebModal
        data-id='CarsModal'
        sx={{
          display: 'grid',
          alignContent: 'start',
          width: '517px',
          height: '311px',
          color: 'rgba(255, 255, 255, 1)',
          backgroundColor: 'rgba(255, 255, 255, 1)',
          borderRadius: '11px',
          gridAutoFlow: 'row',
          gridGap: '20px',
          paddingLeft: '20px',
          paddingRight: '20px',
          paddingTop: '20px',
          paddingBottom: '20px',
        }}
        open={openModal}
        onClose={() => setOpenModal(false)}
      >
        {children}
      </UsewebModal>
      <button onClick={() => setOpenModal((s) => !s)}>Toggle Modal</button>
    </>
  )
}
