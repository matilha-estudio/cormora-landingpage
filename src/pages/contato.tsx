import { motion } from 'framer-motion'
import Head from 'next/head'

import Layout from 'components/Layout'
import ContactInfo from 'components/ContactInfo'
import ContactForm from 'components/ContactForm'

export default function Contact() {
  return (
    <Layout theme="light">
      <motion.div
        className="container"
        key="container2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <Head>
          <title>Contato | Cormora</title>
        </Head>
        <ContactInfo />
        <ContactForm />
      </motion.div>
    </Layout>
  )
}
