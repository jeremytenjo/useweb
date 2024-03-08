export type AnimateNumberCounterProps = {
  el: Element
  start: number
  end: number
  duration: number
  formatProgressOutputFn?: (props: { progress: number }) => {
    output: string | number
  }
}

export default function animateNumberCounter(props: AnimateNumberCounterProps) {
  let startTimestamp = null
  const step = (timestamp) => {
    if (!startTimestamp) startTimestamp = timestamp

    if (startTimestamp) {
      const progress = Math.min((timestamp - startTimestamp) / props.duration, 1)
      const progessRaw = Math.floor(progress * (props.end - props.start) + props.start)

      props.el.innerHTML = props.formatProgressOutputFn
        ? String(props.formatProgressOutputFn({ progress: progessRaw }).output)
        : progessRaw.toLocaleString()

      if (progress < 1) {
        window.requestAnimationFrame(step)
      }
    }
  }

  window.requestAnimationFrame(step)
}
