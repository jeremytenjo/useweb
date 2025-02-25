import React from 'react'

/* eslint-disable react/no-unknown-property */
import Icon from '../../src'

export default (props) => {
  return (
    <Icon {...props} customChildren={props.children}>
      <svg
        xmlns='http://www.w3.org/2000/svg'
        width='24'
        height='22'
        fill='none'
        viewBox='0 0 24 22'
      >
        <path
          stroke='currentcolor'
          fill='none'
          strokeLinecap='round'
          strokeLinejoin='round'
          strokeWidth='2'
          d='M22.77 1.538H1.23l8.616 10.188v7.043l4.308 2.154v-9.197l8.615-10.188z'
        />
      </svg>
    </Icon>
  )
}
