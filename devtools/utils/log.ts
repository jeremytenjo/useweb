import chalk from 'chalk'

export default {
  success: (text) => {
    console.log(`${chalk.green('✔')} ${text}`)
  },
  error: (text) => {
    console.log(' ')
    console.log(`${chalk.red('x')} ${text}`)
    process.exit(1)
  },
}
