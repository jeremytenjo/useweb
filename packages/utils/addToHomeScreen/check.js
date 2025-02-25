const addToHomeScreenCheck = () => {
  return window.addToHomeScreen && window.addToHomeScreen.userChoice
}

export default addToHomeScreenCheck
