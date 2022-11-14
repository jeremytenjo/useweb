import React from 'react'
import Box from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'
import UsewebImage from '@useweb/ui/Image'

export default function Stats() {
  return (
    <Wrapper>
      <Text />
      <BoardGamePlayerCount1 />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Stats'
      sx={{
        display: 'grid',
        width: '70.6px',
        height: '22.99px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
      }}
    >
      {children}
    </Box>
  )
}

const Text = () => {
  return (
    <UsewebText
      text={'2, 670'}
      sx={{
        color: 'rgba(0, 0, 0, 1)',
        fontWeight: 400,
        fontSize: 13.457365036010742,
        fontFamily: 'Poppins',
        lineHeight: '18.503877639770508px',
        textAlign: 'center',
      }}
    />
  )
}

const BoardGamePlayerCount1 = () => {
  return (
    <Box
      data-id='BoardGamePlayerCount1'
      sx={{
        '& img': { width: '22.99px', height: '22.99px' },
      }}
    >
      <UsewebImage
        src='https://s3-alpha-sig.figma.com/img/be62/a12d/b44d167450e0449a99e19f321650b179?Expires=1669593600&Signature=auQgQwEHjB1McWtzPOzyN-HpfJCTX5HzptqFRr4nOizP2YLdKASTA2G4cE1IFtFVJZYBLkG9eufVYEPBiEbTXskR35qOi~mklPvBCOD59odRYGvmLhoMtRchC0cCujbX4ZhWv3H0EUlgd4Cw9rNQskq~RpLad3iuYZGhybwlJbAbarl0vrG4HFiXCN8NtOiJh6YdT26m5XvqCxphjE7M3blY7f~fRLw3HNcrTE4Ew4RamfO2c72mdBdbvdmJ-J-2abS6ewDgMkm3Xvqnn8ZOnoEzhzogQ~GKVYhyIRkS0hgKxAwVLdo4HvwGWokWCVINYxi-w2aUNxDypzo9Ku1BJw__&Key-Pair-Id=APKAINTVSUGEWH5XD5UA'
        width={22.99}
        height={22.99}
        alt='BoardGamePlayerCount1'
        unoptimized
      />
    </Box>
  )
}
