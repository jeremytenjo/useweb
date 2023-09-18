import shell from '../../../../packages/node/shell/shell.js'
;(async function runPrettier() {
  shell(
    `prettier --write '{**/*,*}.{js,jsx,json,ts,tsx}' --config ./devtools/prettier/prettierConfig.json --ignore-path ./devtools/prettier/prettierignore`,
  )
})()
