import ContactForm from '@/components/ContactForm'

export default function AboutPage() {
  return (
    <div className="prose max-w-2xl">
      <h1>About this little love-letter to PDFs</h1>
      <p>
        This site is a minimalist demo showcasing a simulated PDF utility — soft colors, gentle interactions, and zero real uploads. Just a cozy concept.
      </p>
      <h2>Contact</h2>
      <p>Use the form below or email <a href="mailto:hello@example.com">hello@example.com</a>. Say hi! 💞</p>
      <ContactForm />
    </div>
  )
}


