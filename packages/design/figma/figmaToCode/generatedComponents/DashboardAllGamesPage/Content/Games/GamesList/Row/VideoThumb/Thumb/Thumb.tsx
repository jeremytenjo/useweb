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
        src='https://s3-alpha-sig.figma.com/img/c1b7/3ecd/63abaaa716d284b92dbc13aef60b1f8c?Expires=1669593600&Signature=IdAgBtrICHpE0LfJ2C6IglRpNfz8rqB2oJV23yeNDzGAGYv-xpYaZNk6JHc~xtQftfLvtSsgExahbSqH4cDMHwXqRLdPL54bD0HgXv5KpatkbBxtcLKJut9xC0O8-g6YYZ06KjATv4kiGBgPnDyWL~a1VbwftS2yl8dtAqc~K8bI7LrKB4fdviMvxSmvSqDdRJxq2crvBiqTizAOc17fvVW7MgHn~1fjl1N1V6voy3uBmFTzVY2bvm4-x7MpD94F0hFe25xRYagC~JE5ck3NYydHk3RqY6pxGtmyU9XdyYyI2ZPw5KrjQ2jM7YVQeHxdcg9HusCk~qzw237NoEUy3g__&Key-Pair-Id=APKAINTVSUGEWH5XD5UA'
        width={320}
        height={242}
        alt='Background'
        unoptimized
      />
    </Box>
  )
}
