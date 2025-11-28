import Head from 'next/head'
import { motion } from 'framer-motion'

import RegisterInfo from 'components/RegisterInfo'
import RegisterForm from 'components/RegisterForm'
import Layout from 'components/Layout'

export default function Register() {
  return (
    <Layout theme="light" backgroundColor="var(--colors-grey-50)">
      <motion.div
        className="container"
        key="container2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <Head>
          <title>Cadastro | Cormora</title>
        </Head>
        <RegisterInfo />
        <RegisterForm />
      </motion.div>
    </Layout>
  )
}
