import React from 'react'
import Box from '@useweb/ui/Box'
import UsewebImage from '@useweb/ui/Image'

import Title from './Title/Title'

export default function Thumb() {
  return (
    <Wrapper>
      <Background />
      <Title />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Thumb'
      sx={{
        display: 'grid',
        width: '100%',
        height: '243px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
      }}
    >
      {children}
    </Box>
  )
}

const Background = () => {
  return (
    <Box
      data-id='Background'
      sx={{
        '& img': {
          width: '320px',
          height: '242px',
          color: 'rgba(217, 217, 217, 1)',
          backgroundColor: 'rgba(217, 217, 217, 1)',
        },
      }}
    >
      <UsewebImage
        src='https://s3-alpha-sig.figma.com/img/b8a6/f203/12b6c728498c6f3919b5042c091fdaba?Expires=1669593600&Signature=Od7TuEJ~rFv-5~-wp-UCaBUfcO9aM1udDmC5I6ra13t1mOkq~oLXuLc41fVPOCl5~iC4vGCJ6IQSkSeQWTxo07-VeUQkuJpI-QGu4oTZlE5rQegUvTwM-rQ4wCzuzEhoLKvbuiZ7kK2zdT6N0-zD5iJLhIsxps99aQ7Lu2sRmNzys7DqmBJ~i7IND-xnmtVozE4QFZhvXQkTkDPCRWcNtcsaZY5ID~74cq2PcWZNcm-m243p4ar5JOLQ79MqvFOO8u39Z286CJlGYd9AzLeovI-BvnZ5AFZd9dLFJBn31nbsBDFccLPBk8DVhcsNQ7Cc9BSXeFRv32GhocpXQBXfBg__&Key-Pair-Id=APKAINTVSUGEWH5XD5UA'
        width={320}
        height={242}
        alt='Background'
        unoptimized
      />
    </Box>
  )
}
