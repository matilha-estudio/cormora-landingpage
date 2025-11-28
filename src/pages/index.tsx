import { motion } from 'framer-motion'

import Hero from 'components/Hero'
import Resources from 'components/Resources'
import Resume from 'components/Resume'
import Layout from 'components/Layout'
import ResumeFooter from 'components/ResumeFooter'
import ResumeHeader from 'components/ResumeHeader'
import WhitePlanCard from 'components/ResumeHeader/WhitePlanCard'

export default function Home() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <Layout backgroundColor="var(--colors-white)">
        <Hero />
        <Resources />
        <ResumeHeader />
        <Resume />
        <WhitePlanCard />
        <ResumeFooter />
      </Layout>
    </motion.div>
  )
}
