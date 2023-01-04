import chalk from 'chalk'

export default {
  success: (text, options: { noSpaces?: boolean } = {}) => {
    !options.noSpaces && console.log(' ')
    console.log(`${chalk.green('✔')} ${text}`)
    !options.noSpaces && console.log(' ')
  },
  progress: (text, options: { noSpaces?: boolean } = {}) => {
    console.log(`${chalk.yellowBright('⚡')}${text}`)
    !options.noSpaces && console.log(' ')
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
