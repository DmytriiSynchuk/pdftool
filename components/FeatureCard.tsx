import clsx from 'clsx'

type FeatureCardProps = {
  icon: string
  title: string
  description: string
}

export default function FeatureCard({ icon, title, description }: FeatureCardProps) {
  return (
    <article
      className={clsx(
        'group relative rounded-2xl p-px',
        'bg-gradient-to-br from-pink-300/60 via-fuchsia-300/40 to-purple-300/60',
        'transition-transform duration-300 hover:-translate-y-1'
      )}
    >
      <div className="card h-full">
        <div className="flex items-start gap-3">
          <div
            aria-hidden
            className={clsx(
              'grid h-10 w-10 place-items-center rounded-xl',
              'bg-gradient-to-br from-pink-500 to-fuchsia-500 text-white shadow'
            )}
          >
            <span className="text-lg">{icon}</span>
          </div>
          <div>
            <h3 className="font-semibold tracking-tight">{title}</h3>
            <p className="mt-1 text-sm text-gray-600">{description}</p>
          </div>
        </div>
        <div className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100" style={{
          background:
            'radial-gradient(600px 200px at 0% 0%, rgba(236,72,153,0.10), transparent 40%), radial-gradient(600px 200px at 100% 0%, rgba(217,70,239,0.10), transparent 40%)'
        }} />
      </div>
    </article>
  )
}


