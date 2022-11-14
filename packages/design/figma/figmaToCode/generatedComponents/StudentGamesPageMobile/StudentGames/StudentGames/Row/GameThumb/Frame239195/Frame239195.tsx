import React from 'react'
import Box from '@useweb/ui/Box'

import ImageIcon from './Image/Image'

export default function Frame239195() {
  return (
    <Wrapper>
      <ImageIcon
        sx={{
          width: '127.17px',
          height: '127.17px',
          color: 'rgba(245, 245, 245, 1)',
          backgroundImage:
            'url("https://s3-alpha-sig.figma.com/img/02a6/bf16/2dc8a94966f0715f24c268eafbd47984?Expires=1669593600&Signature=CvAbf1-NNBGdpZXL7SDZkzDaRK8PlZnxkYHILIJMOTb34Rqx4Ylw0oNxLH71UjeRHGimxi--iH5e8LBExum2FGUtOwGj8t8xh3sMWHXzmLd8nnEBWR2AuHhu8M6abXF6zfN~TJ2hFQz~stFaaLOmg7r9nY6jxTUa55d6xe4~q1l453J49QvqKBTBVEmRJ92bPHuAwZvEtvOE9aT1YCB7SqV5XRKHvkv8QysFDgdqh5Ar4TUyLC2VFQEy6X5n8UBY2HhR9elpcHVV-gBv1hRUxw4ATaBT6ix1GYUbu2HpWwU0ox1lidOD-GvLUTMBIcFr-S3ey2NGd5CmQQlspb1kkw__&Key-Pair-Id=APKAINTVSUGEWH5XD5UA")',
          borderRadius: '3.3137619495391846px',
        }}
        viewBox='0 0 127.16552734375 127.16552734375'
      />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Frame239195'
      sx={{
        display: 'grid',
        width: '127.8px',
        height: '127.8px',
        color: 'rgba(255, 255, 255, 1)',
        backgroundColor: 'rgba(0, 0, 0, 0)',
      }}
    >
      {children}
    </Box>
  )
}
