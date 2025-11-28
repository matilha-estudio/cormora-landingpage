import type { NextApiRequest, NextApiResponse } from 'next/types'
import api from 'services/api'

type GoogleRecaptchaResponseSuccess = {
  success: true
  challenge_ts: string
  hostname: string
}

type GoogleRecaptchaResponseError = {
  success: false
  'error-codes': string[]
}

type GoogleRecaptchaResponse =
  | GoogleRecaptchaResponseSuccess
  | GoogleRecaptchaResponseError

export type RecaptchaResponse = (
  | GoogleRecaptchaResponseSuccess
  | Omit<GoogleRecaptchaResponseError, 'error-codes'>
) & { message: string }

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  try {
    if (req.method !== 'POST') {
      throw { message: 'Invalid method', status: 405 }
    }

    const { token } = req.body
    if (!token) {
      throw { message: '"token" body param not found', status: 422 }
    }

    const [url, secret] = [
      process.env.RECAPTCHA_URL,
      process.env.RECAPTCHA_SECRET
    ]
    if (!url || !secret) {
      throw { message: 'Environment not ready', status: 503 }
    }

    const { data } = await api.post<GoogleRecaptchaResponse>(
      url,
      `secret=${secret}&response=${token}`,
      {
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded'
        }
      }
    )

    if (!data.success) {
      throw {
        message: data['error-codes'].at(0),
        status: 200
      }
    }

    return res.status(200).json({ message: '', ...data })
  } catch (error) {
    const hasDetailedError = error && typeof error === 'object'

    const message =
      hasDetailedError &&
      'message' in error &&
      typeof error.message === 'string'
        ? error.message
        : 'Internal error.'

    const status =
      hasDetailedError && 'status' in error && typeof error.status === 'number'
        ? error.status
        : 500

    return res.status(status).json({
      success: false,
      message
    })
  }
}
