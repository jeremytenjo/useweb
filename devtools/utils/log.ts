import chalk from 'chalk'

export default {
  success: (text) => {
    console.log(`${chalk.green('✔')} ${text}`)
  },
  error: (text) => {
    console.log(' ')
    console.log(`${chalk.red('x')} ${text}`)
    console.log(' ')
    console.trace()
    process.exit(1)
  },
}
