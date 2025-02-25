const addToHomeScreen = () => {
  return window.addToHomeScreen && window.addToHomeScreen.prompt()
}

export default addToHomeScreen
