export const hideSplashPage = () => {
  const splashPage = document.querySelector<HTMLElement>('#splashPage')
  if (splashPage) splashPage.style.opacity = '0'
}
