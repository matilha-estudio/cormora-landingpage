module.exports = {
  webpack: (config) => {
    config.module.rules.push({
      test: /\.svg$/i,
      issuer: /\.[jt]sx?$/,
      use: ['@svgr/webpack']
    })

    return config
  },
  async redirects() {
    return [
      {
        source: '/preview',
        destination: 'https://sites.joggadigital.com.br/preview/d84dc213',
        permanent: false
      }
    ]
  },
  reactStrictMode: true,
  env: {
    API_ENDPOINT: process.env.API_ENDPOINT,
    ADMIN_URL: process.env.ADMIN_URL,
    NEXT_PUBLIC_RECAPTCHA_SITE: process.env.NEXT_PUBLIC_RECAPTCHA_SITE,
    RECAPTCHA_SECRET: process.env.RECAPTCHA_SECRET,
    RECAPTCHA_URL: process.env.RECAPTCHA_URL
  }
}
