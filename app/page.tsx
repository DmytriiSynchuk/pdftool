import Link from 'next/link'
import FeatureCard from '@/components/FeatureCard'

export default function HomePage() {
  return (
    <div className="space-y-12">
      <section className="text-center">
        <h1 className="text-3xl sm:text-5xl font-bold tracking-tight">
          Make your PDFs look lovely ✨
        </h1>
        <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
          A soft, simple demo for editing and converting PDFs — cozy UI, no real uploads.
        </p>
        <div className="mt-8">
          <Link href="/tool" className="btn">Give it a try ❤️</Link>
        </div>
      </section>

      <section className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <FeatureCard
          icon="📤"
          title="Sweet Uploads"
          description="Bring your PDFs in with a smile — nothing leaves your browser."
        />
        <FeatureCard
          icon="✨"
          title="Gentle Convert"
          description="Click once and let the magic happen — a purely visual makeover."
        />
        <FeatureCard
          icon="💌"
          title="Safe Download"
          description="Buttons to adore, downloads to dream of — disabled for now."
        />
      </section>
    </div>
  )
}


