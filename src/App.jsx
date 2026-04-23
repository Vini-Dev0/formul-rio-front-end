import { useForm } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import styled, { createGlobalStyle } from 'styled-components'
import * as yup from 'yup'

const schema = yup.object({
  nome: yup
    .string()
    .trim()
    .required('Informe seu nome'),
  email: yup
    .string()
    .trim()
    .email('Digite um e-mail valido')
    .required('Informe seu e-mail'),
  senha: yup
    .string()
    .min(6, 'A senha deve ter no minimo 6 caracteres')
    .required('Informe sua senha'),
})

const GlobalStyle = createGlobalStyle`
  * {
    box-sizing: border-box;
  }

  body {
    margin: 0;
    font-family: Arial, sans-serif;
    background: #f4f4f4;
  }
`

const Page = styled.main`
  min-height: 100vh;
  display: grid;
  place-items: center;
  padding: 24px;
`

const Card = styled.section`
  width: 100%;
  max-width: 420px;
  background: #ffffff;
  border: 1px solid #dddddd;
  border-radius: 12px;
  padding: 28px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.08);
`

const Title = styled.h1`
  margin: 0 0 8px;
  font-size: 28px;
  color: #222222;
`

const Description = styled.p`
  margin: 0 0 24px;
  color: #666666;
`

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 16px;
`

const Field = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
`

const Label = styled.label`
  font-size: 14px;
  font-weight: 600;
  color: #333333;
`

const Input = styled.input`
  width: 100%;
  border: 1px solid #cfcfcf;
  border-radius: 8px;
  padding: 12px;
  font-size: 15px;
  outline: none;

  &:focus {
    border-color: #222222;
  }
`

const ErrorMessage = styled.span`
  min-height: 18px;
  font-size: 13px;
  color: #d93025;
`

const Button = styled.button`
  border: 0;
  border-radius: 8px;
  padding: 12px;
  font-size: 16px;
  font-weight: 700;
  color: #ffffff;
  background: #222222;
  cursor: pointer;

  &:hover {
    background: #111111;
  }
`

function App() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
  })

  const onSubmit = (data) => {
    console.log(data)
  }

  return (
    <>
      <GlobalStyle />

      <Page>
        <Card>
          <Title>Cadastro</Title>
          <Description>Preencha nome, e-mail e senha para enviar.</Description>

          <Form onSubmit={handleSubmit(onSubmit)}>
            <Field>
              <Label htmlFor="nome">Nome</Label>
              <Input id="nome" type="text" placeholder="Seu nome" {...register('nome')} />
              <ErrorMessage>{errors.nome?.message}</ErrorMessage>
            </Field>

            <Field>
              <Label htmlFor="email">E-mail</Label>
              <Input
                id="email"
                type="email"
                placeholder="seuemail@exemplo.com"
                {...register('email')}
              />
              <ErrorMessage>{errors.email?.message}</ErrorMessage>
            </Field>

            <Field>
              <Label htmlFor="senha">Senha</Label>
              <Input
                id="senha"
                type="password"
                placeholder="Digite sua senha"
                {...register('senha')}
              />
              <ErrorMessage>{errors.senha?.message}</ErrorMessage>
            </Field>

            <Button type="submit">Cadastrar</Button>
          </Form>
        </Card>
      </Page>
    </>
  )
}

export default App
