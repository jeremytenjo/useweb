import React from 'react'
import Box from '@useweb/ui/Box'
import UsewebImage from '@useweb/ui/Image'

import Button from './containers/Button/Button'

export default function Ctas() {
  return (
    <Wrapper>
      <Button />
      <Ellipse25 />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Ctas'
      sx={{
        display: 'grid',
        width: '200px',
        height: '50px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'column',
        gridGap: '20px',
        alignItems: 'center',
        alignContent: 'center',
      }}
    >
      {children}
    </Box>
  )
}

const Ellipse25 = () => {
  return (
    <Box
      data-id='Ellipse25'
      sx={{
        '& img': { width: '50px', height: '50px' },
      }}
    >
      <UsewebImage
        src='https://s3-alpha-sig.figma.com/img/66fe/7622/ad3e5b6857f0526861ab10d633fcd3a5?Expires=1670198400&Signature=dMh~RlxFfJpogxDClHDFRPjDzXEc4b6jykFrtkUk~i582QV4AoR4LzcTlp7INFifrZcqqtxAXIYjNfY0eiIF1ui0a9K0tFk83tSIwbJfU85zkI~8pvl4el9zbJcEbNsVzPgWIwP86WweC4pw0hxYk9ClOK8QG-yjsljNL~uBqbnXKHw2PAvU1ZI3Ud9eX1UJAVOgi4TxZpJsVOV-ojxpNaT05DhReNVBvtbCp4xUE3putlBuVp9I6DIVHHGiuS5u5bv0VDpOl~7nnqs49r9OdDBNHwCFoaJegXDgwYpxM~jBuQ1jOYpckc66lrTDJuF1KEb4Tt9nZnZn~JaGEM06zw__&Key-Pair-Id=APKAINTVSUGEWH5XD5UA'
        width={50}
        height={50}
        alt='Ellipse25'
        unoptimized
      />
    </Box>
  )
}
