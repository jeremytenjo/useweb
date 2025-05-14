import React from 'react'
import Text from '@useweb/ui/Text'
import assert from '@useweb/assert'
import { inView } from 'motion'
import animateNumberCounter from '@useweb/animate-number-counter'
import formatToUnits from '@useweb/format-to-units'

export type AnimatedNumberCounterProps = {
  number: number | undefined
  animationDelay?: number
  duration?: number
  disableNumberFormatting?: boolean
  sx?: any
  loading?: boolean
}

export default function AnimatedNumberCounter(props: AnimatedNumberCounterProps) {
  assert<AnimatedNumberCounterProps>({
    props,
    requiredProps: ['number'],
  })

  const ref = React.useRef<HTMLDivElement | null>(null)

  React.useEffect(() => {
    if (ref.current && !props.loading && props.number !== undefined) {
      const unsub = inView(ref.current, () => {
        if (ref.current) {
          const numberEl = ref.current.querySelector(
            '[data-id="AnimatedNumberCounter_Value"]',
          )

          if (numberEl) {
            setTimeout(() => {
              animateNumberCounter({
                el: numberEl,
                start: 0,
                end: props.number,
                duration: props.duration || 1000,
                formatProgressOutputFn(p) {
                  if (props.disableNumberFormatting) return { output: p.progress }

                  return {
                    output: formatToUnits({
                      number: p.progress,
                    }).number,
                  }
                },
              })
            }, props.animationDelay || 0)
          }
        }
      })

      return () => {
        unsub()
      }
    }
  }, [props.number, props.loading])

  return (
    <div ref={ref}>
      <Text
        data-id='AnimatedNumberCounter_Value'
        text={'0'}
        tag='p'
        sx={{
          ...props.sx,
        }}
      />
    </div>
  )
}
