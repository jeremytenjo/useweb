import chalk from 'chalk'

export default {
  success: (text) => {
    console.log(' ')
    console.log(`${chalk.green('✔')} ${text}`)
    console.log(' ')
  },
  progress: (text) => {
    console.log(`${chalk.yellowBright('⚡')}${text}`)
    console.log(' ')
  },
  error: (text) => {
    const message = typeof text === 'object' ? JSON.stringify(text, null, 2) : text

    console.log(' ')
    console.log(`${chalk.red('x')} ${message}`)
    console.log(' ')
    console.trace()
    process.exit(1)
  },
}
