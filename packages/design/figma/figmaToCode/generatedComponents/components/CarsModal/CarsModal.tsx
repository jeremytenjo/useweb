import React, { useState } from 'react'
import UsewebModal from '@useweb/ui/Modal'

import Header from './containers/Header/Header'
import Cta from './containers/Cta/Cta'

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
        sx={{}}
        open={openModal}
        onClose={() => setOpenModal(false)}
      >
        {children}
      </UsewebModal>
      <button onClick={() => setOpenModal((s) => !s)}>Toggle Modal</button>
    </>
  )
}
