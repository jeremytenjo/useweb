export type AnimateNumberCounterProps = {
  el: Element
  start: number
  end: number
  duration: number
}

export default function animateNumberCounter(props: AnimateNumberCounterProps) {
  let startTimestamp = null
  const step = (timestamp) => {
    if (!startTimestamp) startTimestamp = timestamp

    if (startTimestamp) {
      const progress = Math.min((timestamp - startTimestamp) / props.duration, 1)
      props.el.innerHTML = Math.floor(
        progress * (props.end - props.start) + props.start,
      ).toLocaleString()

      if (progress < 1) {
        window.requestAnimationFrame(step)
      }
    }
  }

  window.requestAnimationFrame(step)
}
