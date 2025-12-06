'use client'

import { Header } from '@/components/layout/Header-simple'
import { Footer } from '@/components/layout/Footer'
import { ContactForm } from './ContactForm'

export default function ContactPage() {
  return (
    <div className="min-h-screen">
      <Header />
      
      <main className="flex-1">
        <ContactForm />
      </main>

      <Footer />
    </div>
  )
}