import React from 'react'

/* eslint-disable react/no-unknown-property */
import Icon from '../../src'

export default (props) => {
  return (
    <Icon {...props} customChildren={props.children}>
      <svg
        width='20'
        height='18'
        viewBox='0 0 20 18'
        fill='none'
        xmlns='http://www.w3.org/2000/svg'
      >
        <path
          fillRule='evenodd'
          clipRule='evenodd'
          d='M10 4C9.33 2.268 7.453 1 5.5 1C2.957 1 1 2.932 1 5.5C1 9.029 4.793 11.758 10 17C15.207 11.758 19 9.029 19 5.5C19 2.932 17.043 1 14.5 1C12.545 1 10.67 2.268 10 4Z'
          stroke='#fff'
        />
      </svg>
    </Icon>
  )
}
