export type GetRandomNumberProps = { min?: number; max?: number }

export default function getRandomNumber(props: GetRandomNumberProps = {}) {
  const { min = 0, max = 100 } = props
  const randomNumber = Math.floor(Math.random() * (min - max + 1)) + min

  return randomNumber
}
