import React from 'react'
import MuiButton from '@useweb/ui/Button'

import VariantDefaultSizeMobile from './VariantDefaultSizeMobile/VariantDefaultSizeMobile'
import VariantOutlinedSizeMobile from './VariantOutlinedSizeMobile/VariantOutlinedSizeMobile'
import VariantGradientSizeMobile from './VariantGradientSizeMobile/VariantGradientSizeMobile'
import VariantSevereSizeMobile from './VariantSevereSizeMobile/VariantSevereSizeMobile'
import VariantDisabledSizeMobile from './VariantDisabledSizeMobile/VariantDisabledSizeMobile'
import VariantDefaultSizeDesktop from './VariantDefaultSizeDesktop/VariantDefaultSizeDesktop'

export default function Button() {
  return (
    <Wrapper>
      <VariantDefaultSizeMobile />
      <VariantOutlinedSizeMobile />
      <VariantGradientSizeMobile />
      <VariantSevereSizeMobile />
      <VariantDisabledSizeMobile />
      <VariantDefaultSizeDesktop />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <MuiButton
      data-id='Button'
      sx={{
        borderColor: 'rgba(151, 71, 255, 1)',
        borderWidth: '1px',
        borderRadius: '5px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '10px',
        justifyContent: 'center',
        alignContent: 'start',
        paddingLeft: '20px',
        paddingRight: '20px',
        paddingTop: '20px',
        paddingBottom: '20px',
      }}
      name='button'
    >
      {children}
    </MuiButton>
  )
}
