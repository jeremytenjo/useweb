import React from 'react'
import UsewebBox from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

export default function Content() {
  return (
    <Wrapper>
      <GraphicsDesignText />
      <DigitalMarketingText />
      <WritingTranslationText />
      <VideoAnimationText />
      <MusicAudioText />
      <ProgrammingTechText />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebBox
      data-id='Content'
      sx={{
        display: 'grid',
        alignContent: 'start',
        width: '61px',
        height: '224px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '16px',
      }}
    >
      {children}
    </UsewebBox>
  )
}

const GraphicsDesignText = () => {
  return (
    <UsewebText
      text={`Gaming`}
      sx={{
        color: 'rgba(116, 118, 126, 1)',
        fontWeight: 400,
        fontSize: 16,
        fontFamily: 'Inter',
        lineHeight: '24px',
        textAlign: 'left',
      }}
    />
  )
}

const DigitalMarketingText = () => {
  return (
    <UsewebText
      text={`Tech`}
      sx={{
        color: 'rgba(116, 118, 126, 1)',
        fontWeight: 400,
        fontSize: 16,
        fontFamily: 'Inter',
        lineHeight: '24px',
        textAlign: 'left',
      }}
    />
  )
}

const WritingTranslationText = () => {
  return (
    <UsewebText
      text={`Makeup`}
      sx={{
        color: 'rgba(116, 118, 126, 1)',
        fontWeight: 400,
        fontSize: 16,
        fontFamily: 'Inter',
        lineHeight: '24px',
        textAlign: 'left',
      }}
    />
  )
}

const VideoAnimationText = () => {
  return (
    <UsewebText
      text={`Fashion`}
      sx={{
        color: 'rgba(116, 118, 126, 1)',
        fontWeight: 400,
        fontSize: 16,
        fontFamily: 'Inter',
        lineHeight: '24px',
        textAlign: 'left',
      }}
    />
  )
}

const MusicAudioText = () => {
  return (
    <UsewebText
      text={`Film`}
      sx={{
        color: 'rgba(116, 118, 126, 1)',
        fontWeight: 400,
        fontSize: 16,
        fontFamily: 'Inter',
        lineHeight: '24px',
        textAlign: 'left',
      }}
    />
  )
}

const ProgrammingTechText = () => {
  return (
    <UsewebText
      text={`Music`}
      sx={{
        color: 'rgba(116, 118, 126, 1)',
        fontWeight: 400,
        fontSize: 16,
        fontFamily: 'Inter',
        lineHeight: '24px',
        textAlign: 'left',
      }}
    />
  )
}
