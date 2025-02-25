import twit from 'twit'

export default ({ twitterApiConfig }) => {
  return new twit(twitterApiConfig)
}
