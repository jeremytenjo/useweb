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
        src='https://s3-alpha-sig.figma.com/img/375f/deb1/56f5a15b15e6ef2d266810469e92a010?Expires=1669593600&Signature=V5iu3qg0Te-4H6WTvUSILEsQvb6GDces9uf0nbCGmb1pdEDup2tZKDkNMpPddSbvxbGvIMRUtu~A27sbrs1jgke-C5rpSMttZawE1rw9pt9RWmNaH6~wmcs3TVAIHwVDOkf31jIpVfR48hBOvDUQubaYY1HZrnvHT6bLf~8P3fWyPWhZCnzAW5ngKXoZueGUAlX~Qe0vs5hZUYDy6wQiX5F6~mScsxQukRG6HVOyzn34HTTmGWySJ5tfwnTCbi8mUHfWN~MV8pIq3f9cFojpgca5VaOJkG6a5k5PyyQW794ji35OdU0rnL~KHEdj4MeeeTGRuQHb3HiZGdMEfiLfqA__&Key-Pair-Id=APKAINTVSUGEWH5XD5UA'
        width={320}
        height={242}
        alt='Background'
        unoptimized
      />
    </Box>
  )
}
