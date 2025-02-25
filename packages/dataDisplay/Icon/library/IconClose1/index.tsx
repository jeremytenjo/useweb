import React from 'react'

/* eslint-disable react/no-unknown-property */
import Icon from '../../src'

export default (props) => {
  return (
    <Icon {...props} customChildren={props.children}>
      <svg
        xmlns='http://www.w3.org/2000/svg'
        width='22'
        height='22'
        fill='none'
        viewBox='0 0 22 22'
      >
        <path
          fill='currentColor'
          d='M18.778 3.222A10.928 10.928 0 0011 0C8.062 0 5.3 1.144 3.222 3.222A10.928 10.928 0 000 11c0 2.938 1.144 5.7 3.222 7.778A10.928 10.928 0 0011 22c2.938 0 5.7-1.144 7.778-3.222A10.928 10.928 0 0022 11c0-2.938-1.144-5.7-3.222-7.778zM11 20.71c-5.355 0-9.71-4.356-9.71-9.711S5.644 1.29 11 1.29s9.71 4.355 9.71 9.71-4.355 9.71-9.71 9.71z'
        />
        <path
          stroke='currentColor'
          strokeLinecap='round'
          strokeLinejoin='round'
          strokeWidth='1.4'
          d='M15 7.5L7.5 15M7.5 7.5L15 15'
        />
      </svg>
    </Icon>
  )
}
