import React, { useState } from 'react'
import Modal from '@useweb/ui/Modal'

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
      <Modal
        data-id='CarsModal'
        sx={{
          display: 'grid',
          alignContent: 'start',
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
        onClose={() => {
          return setOpenModal(false)
        }}
      >
        {children}
      </Modal>
      <button
        onClick={() => {
          return setOpenModal((s) => {
            return !s
          })
        }}
      >
        Toggle Modal
      </button>
    </>
  )
}
