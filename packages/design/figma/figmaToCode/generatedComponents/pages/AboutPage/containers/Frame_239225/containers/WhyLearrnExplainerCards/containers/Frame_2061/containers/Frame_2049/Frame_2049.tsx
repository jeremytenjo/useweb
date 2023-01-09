import React from 'react'
import UsewebBox from '@useweb/ui/Box'
import UsewebImage from '@useweb/ui/Image'
import UsewebText from '@useweb/ui/Text'

export type Frame_2049Props = any

export default function Frame_2049() {
  return (
    <Wrapper>
      <Rectangle_707 />
      <CreateText />
      <LearnHowToBuildAndCoText />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebBox
      data-id='Frame_2049'
      sx={{
        display: 'grid',
        alignContent: 'start',
        width: '347.93px',
        height: '429.04px',
        color: 'rgba(255, 255, 255, 1)',
        backgroundColor: 'rgba(255, 255, 255, 1)',
        borderRadius: '17.91044807434082px',
        gridAutoFlow: 'row',
        gridGap: '18px',
        justifyContent: 'center',
        justifyItems: 'center',
        paddingLeft: '36px',
        paddingRight: '36px',
        paddingTop: '36px',
        paddingBottom: '36px',
      }}
    >
      {children}
    </UsewebBox>
  )
}

const Rectangle_707 = () => {
  return (
    <UsewebBox
      data-id='Rectangle_707'
      sx={{
        '& img': {
          width: '274.93px',
          height: '231.04px',
          color: 'rgba(237, 242, 242, 1)',
          backgroundColor: 'rgba(237, 242, 242, 1)',
          borderRadius: '7.16417932510376px',
        },
      }}
    >
      <UsewebImage
        src='https://s3-alpha-sig.figma.com/img/ec60/7dec/74d9c75e16fd3c16cae344729472c266?Expires=1674432000&Signature=oXcN8l5fP~6uyeDjE4~GJnFLY2~3T61tB3r7wdQw2XAldcEl8r-RDKdnoTKs4zVLjGDUkRcXSrFndTVVCQljlX8RQyywCzHTmsadhFvKPVDC0mMIFyJ-zYDb24zHPn9TUbKRU3KdzPzjl9lVCpjYSyn8Ds823oJ8~v2Cn-huMYPfPKUQW~XXm4Io3TvJuX6OYZSmBX9ZcgxTJNwLZLD575S~X5XBXvacLFwKQYcmEqT7wfIylwX1kV8Y6NFS5GQtbog6JP483IPYelP1KY4z8mES9YygfMeGEdUKB~Vmvta0bdb~9rYZI0b-ktykBldLNrMYoQ~fTMJFXSGPy1weFA__&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4'
        width={274.93}
        height={231.04}
        alt='Rectangle_707'
        unoptimized
      />
    </UsewebBox>
  )
}

const CreateText = () => {
  return (
    <UsewebText
      text={`Create`}
      sx={{
        color: 'rgba(24, 45, 153, 1)',
        fontWeight: 700,
        fontSize: 21.492538452148438,
        lineHeight: '29.5522403717041px',
        textAlign: 'center',
      }}
    />
  )
}

const LearnHowToBuildAndCoText = () => {
  return (
    <UsewebText
      text={`Learn how to build and code the game.`}
      sx={{
        color: 'rgba(124, 123, 144, 1)',
        fontWeight: 600,
        fontSize: 16.119403839111328,
        lineHeight: '29.5522403717041px',
        textAlign: 'center',
      }}
    />
  )
}
