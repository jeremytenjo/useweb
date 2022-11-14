import React from 'react'
import Box from '@useweb/ui/Box'
import UsewebImage from '@useweb/ui/Image'
import UsewebText from '@useweb/ui/Text'

export default function CreatorInfo() {
  return (
    <Wrapper>
      <Ellipse24 />
      <AnnieBeckText />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='CreatorInfo'
      sx={{
        display: 'grid',
        width: '172.81px',
        height: '19.63px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'column',
        gridGap: '12px',
      }}
    >
      {children}
    </Box>
  )
}

const Ellipse24 = () => {
  return (
    <Box
      data-id='Ellipse24'
      sx={{
        '& img': { width: '19.63px', height: '19.63px' },
      }}
    >
      <UsewebImage
        src='https://s3-alpha-sig.figma.com/img/fdfe/105c/6a9050af8638c16354ae7f097fc68cbf?Expires=1669593600&Signature=gLFgU-8ocbvXfUakDlor2WLwScxByzlY3Rp~-Xt605JXcdqpi5baSBpd0gi~aaOALrzDhj1Bh6Tiao4kxVdERWLR3xoZMzM21xR1Y2tCkSbwgvGxZVXwwoQEEThcqf1kL~UNQqDmyYvHKOgf8YxCbAGP7ccwhcjxmTGE3lrWl3IAHB3ZKnM8lvzO7VHS7OUGMbMyY8xNgDLmeyPZ58TgP34GBTps~WcMZF3qZKnMyE13BC0bZLwhIr36chn~3Imj32SjC5rirI9fIpHyrTsT3orUFjioMXuEqFFywC3zrq9-Pmh~yilANXvd5McJMFYuJAvS~AWaNDY~k5rgYTi5ZA__&Key-Pair-Id=APKAINTVSUGEWH5XD5UA'
        width={19.63}
        height={19.63}
        alt='Ellipse24'
        unoptimized
      />
    </Box>
  )
}

const AnnieBeckText = () => {
  return (
    <UsewebText
      text={'Annie Beck'}
      sx={{
        color: 'rgba(0, 31, 69, 1)',
        fontWeight: 400,
        fontSize: 13.457365036010742,
        fontFamily: 'Poppins',
        lineHeight: '18.503877639770508px',
        textAlign: 'left',
      }}
    />
  )
}
