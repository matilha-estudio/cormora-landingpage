import { useState } from 'react'
import { SubmitHandler, useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'

import api from 'services/api'
import Container from '../Container'
import Button from '../Button'
import FormControl from '../FormControl'

import * as S from './styles'

const contactFormSchema = z.object({
  name: z.string().min(10, 'Preencha o nome completo'),
  email: z
    .string({
      required_error: 'Preencha o e-mail'
    })
    .email({
      message: 'E-mail inválido'
    }),
  message: z.string({ required_error: 'Preencha a mensagem' })
})

type ContactForm = z.infer<typeof contactFormSchema>

interface ResponseData {
  message: string
}

type StatusProps = 'iddle' | 'success' | 'failed'

const ContactForm = () => {
  const [status, setStatus] = useState('iddle' as StatusProps)
  const {
    register,
    reset,
    handleSubmit,
    formState: { errors, isValid, isSubmitting }
  } = useForm<ContactForm>({
    resolver: zodResolver(contactFormSchema),
    mode: 'onChange'
  })

  const onSubmit: SubmitHandler<ContactForm> = async (data) => {
    try {
      const { data: responseData } = await api.post<ResponseData>(
        '/contact',
        data
      )

      if (responseData.message !== 'Mensagem enviada com sucesso') {
        setStatus('failed')
      }

      reset()
      setStatus('success')
    } catch (e) {
      setStatus('failed')
    }
  }

  return (
    <S.Wrapper>
      <Container>
        <S.Title>Buscamos construir um sistema cada vez melhor!</S.Title>
        <S.Message>
          O que você gostaria de ver nas próximas atualizações?
        </S.Message>
        <S.Form onSubmit={handleSubmit(onSubmit)}>
          <S.FormControlGroup>
            <FormControl
              {...register('name', {
                required: true
              })}
              label="Nome"
              placeholder="Seu nome"
              id="name"
              type="text"
              errorMessage={errors.name?.message}
            />
            <FormControl
              {...register('email', {
                required: true
              })}
              label="E-mail"
              placeholder="Seu e-mail"
              id="email"
              type="text"
              errorMessage={errors.email?.message}
            />
          </S.FormControlGroup>
          <FormControl
            {...register('message', {
              required: true
            })}
            label="Mensagem"
            placeholder="Digite sua mensagem aqui"
            id="message"
            type="text"
            errorMessage={errors.message?.message}
            as="textarea"
          />
          <Button
            label="Enviar"
            width="138px"
            type="submit"
            small
            disabled={!isValid || isSubmitting}
          />
          {status === 'failed' && (
            <S.ErrorMessage>
              Erro ao enviar, por favor tente novamente.
            </S.ErrorMessage>
          )}
          {status === 'success' && (
            <S.SuccessMessage>Mensagem enviada com sucesso!</S.SuccessMessage>
          )}
        </S.Form>
      </Container>
    </S.Wrapper>
  )
}

export default ContactForm
