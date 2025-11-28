import { useEffect, useMemo, useRef, useState } from 'react'
import { SubmitHandler, useForm } from 'react-hook-form'
import InputMask from 'react-input-mask'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'

import validateCPF from 'helpers/validateCPF'
import validateCNPJ from 'helpers/validateCNPJ'
import api from 'services/api'
import Container from 'components/Container'
import Button from 'components/Button'
import FormControl from 'components/FormControl'
import CheckBox from 'components/CheckBox'
import ReCAPTCHA from 'react-google-recaptcha'

import * as S from './styles'
import axios, { AxiosError } from 'axios'
import { RecaptchaResponse } from 'pages/api/recaptcha'

const recaptchaSitekey = process.env.NEXT_PUBLIC_RECAPTCHA_SITE || ''

const registerFormSchema = z
  .object({
    name: z.string().min(3, 'Preencha o nome'),
    email: z
      .string({
        required_error: 'Preencha o e-mail'
      })
      .email({
        message: 'E-mail inválido'
      }),
    cpf: z
      .string({ required_error: 'Preencha o CPF' })
      .refine(validateCPF, 'CPF inválido'),
    phone: z
      .string({
        required_error: 'Preencha o telefone'
      })
      .refine((phone) => !phone.includes('_'), 'Telefone inválido'),
    hasCNPJ: z.boolean(),
    cnpj: z.string({ required_error: 'Preencha o CNPJ' }),
    company_name: z.string(),
    acceptedPrivacyPolicy: z.literal<boolean>(true, {
      errorMap: () => ({ message: 'É necessário aceitar os termos' })
    })
  })
  .refine(({ hasCNPJ, cnpj }) => !hasCNPJ || validateCNPJ(cnpj), {
    message: 'CNPJ inválido',
    path: ['cnpj']
  })
  .refine(({ hasCNPJ, company_name }) => !hasCNPJ || company_name.length, {
    message: 'Preencha o nome da empresa',
    path: ['company_name']
  })

type RegisterForm = z.infer<typeof registerFormSchema>

type StatusProps = 'iddle' | 'success' | 'failed'
type SuccessResponseData = {
  message: string
}

type RegisterFormKeys = keyof RegisterForm
type ErrorResponseData = Partial<Record<RegisterFormKeys, string[]>>

const RegisterForm = () => {
  const [status, setStatus] = useState('iddle' as StatusProps)
  const [statusMessage, setStatusMessage] = useState('')
  const [hasRecaptchaToken, setHasRecaptchaToken] = useState(false)

  const recaptchaRef = useRef<ReCAPTCHA>(null)

  const {
    register,
    reset,
    handleSubmit,
    watch,
    formState: { errors, isValid, isSubmitting },
    setValue,
    setFocus,
    setError
  } = useForm<RegisterForm>({
    resolver: zodResolver(registerFormSchema),
    mode: 'onChange',
    defaultValues: {
      hasCNPJ: false,
      acceptedPrivacyPolicy: false
    },
    shouldFocusError: true
  })

  const hasCompany = watch('hasCNPJ', false)
  const phone = watch('phone', '')

  const phoneMask = useMemo(
    () => (phone.charAt(5) === '9' ? '(99) 99999-9999' : '(99) 9999-9999'),
    [phone]
  )

  useEffect(() => {
    const fieldsWithError = Object.keys(errors) as Array<keyof typeof errors>
    const firstField = fieldsWithError.at(0)

    console.dir(errors)

    if (
      typeof firstField === 'string' &&
      firstField.length &&
      firstField !== 'root'
    ) {
      setFocus(firstField)
    }
  }, [errors, setFocus])

  function handleRecaptchaChange(token: string | null) {
    setHasRecaptchaToken(Boolean(token))
  }

  const onSubmit: SubmitHandler<RegisterForm> = async (data) => {
    const resolvedData: typeof data = hasCompany
      ? data
      : {
          ...data,
          cnpj: '',
          company_name: ''
        }

    const token = recaptchaRef.current?.getValue()

    try {
      const { data: recaptchaData } = await axios.post<RecaptchaResponse>(
        '/api/recaptcha',
        {
          token
        }
      )

      if (!recaptchaData.success) throw 'error'
    } catch (error) {
      setStatusMessage('ReCAPTCHA inválido')
      setStatus('failed')
      return
    }

    try {
      const { data: responseData } = await api.post<SuccessResponseData>(
        '/registration/user-registration',
        resolvedData
      )

      if (responseData.message !== 'Mensagem enviada com sucesso') {
        setStatus('failed')
      }

      reset()
      setValue('phone', '')
      setValue('cpf', '')
      setValue('cnpj', '')

      setStatusMessage('')
      setStatus('success')
    } catch (e) {
      if (e instanceof AxiosError) {
        console.error(e)

        const data = e.response?.data as ErrorResponseData

        const messages = Object.entries(data).map((item) => {
          const field = item.at(0) as keyof RegisterForm
          const details = item.at(1) as string[]
          const resolvedDetails = details.at(0)?.includes('taken')
            ? 'já cadastrado'
            : details.toString()

          const labeledField =
            field === 'cpf' ? 'CPF' : field === 'email' ? 'E-mail' : field

          setError(
            field,
            {
              message: `${labeledField} ${resolvedDetails}`,
              type: 'custom'
            },
            {
              shouldFocus: true
            }
          )

          return `${field} ${resolvedDetails}`
        })

        const message =
          messages.at(0) || 'Não foi possível completar o cadastro'

        setStatusMessage(message)
      } else {
        setStatusMessage('Não foi possível completar o cadastro')
      }

      setStatus('failed')
    } finally {
      recaptchaRef.current?.reset()
    }
  }

  return (
    <S.Wrapper>
      <Container>
        <S.Form onSubmit={handleSubmit(onSubmit)}>
          <FormControl
            {...register('name', { required: true })}
            label="Nome"
            placeholder="Seu nome"
            id="name"
            type="text"
            errorMessage={errors.name?.message}
          />
          <FormControl
            {...register('email', { required: true })}
            label="E-mail"
            placeholder="Seu e-mail"
            id="email"
            type="email"
            errorMessage={errors.email?.message}
          />
          <FormControl
            {...register('phone', { required: true })}
            label="Telefone"
            placeholder="(00) 00000-0000"
            id="phone"
            type="tel"
            as={InputMask}
            mask={phoneMask}
            errorMessage={errors.phone?.message}
          />
          <FormControl
            {...register('cpf', { required: true })}
            label="CPF"
            placeholder="000.000.000-00"
            id="cpf"
            type="text"
            errorMessage={errors.cpf?.message}
            as={InputMask}
            mask="999.999.999-99"
          />
          <CheckBox
            {...register('hasCNPJ')}
            label="Tenho CNPJ"
            id="hasCNPJ"
            errorMessage={errors.hasCNPJ?.message}
          />
          <S.CompanyForm style={{ display: hasCompany ? 'flex' : 'none' }}>
            <FormControl
              {...register('cnpj', { required: hasCompany })}
              label="CNPJ"
              placeholder="00.000.000/0000-00"
              id="cnpj"
              type="text"
              errorMessage={errors.cnpj?.message}
              as={InputMask}
              mask="99.999.999/9999-99"
            />
            <FormControl
              {...register('company_name', { required: hasCompany })}
              label="Nome da empresa"
              placeholder="Nome da sua empresa"
              id="company_name"
              type="text"
              errorMessage={errors.company_name?.message}
            />
          </S.CompanyForm>
          <CheckBox
            {...register('acceptedPrivacyPolicy', { required: true })}
            label={<span>Desejo ter acesso antecipado ao sistema Cormora</span>}
            id="acceptedPrivacyPolicy"
            errorMessage={errors.acceptedPrivacyPolicy?.message}
          />
          <ReCAPTCHA
            ref={recaptchaRef}
            sitekey={recaptchaSitekey}
            onChange={handleRecaptchaChange}
          />
          <Button
            label="Solicitar cadastro"
            width="100%"
            type="submit"
            small
            disabled={!isValid || isSubmitting || !hasRecaptchaToken}
          />
          {status === 'failed' && (
            <S.ErrorMessage>{statusMessage}</S.ErrorMessage>
          )}
          {status === 'success' && (
            <S.SuccessMessage>
              Solicitação enviada. Verifique o seu email para saber os próximos
              passos. Não se esqueça de checar também sua caixa de spam.{' '}
            </S.SuccessMessage>
          )}
        </S.Form>
      </Container>
    </S.Wrapper>
  )
}

export default RegisterForm
