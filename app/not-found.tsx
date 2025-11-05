import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="text-center py-24">
      <h1 className="text-3xl font-bold">Page not found</h1>
      <p className="mt-2 text-gray-600">The page you are looking for doesn’t exist.</p>
      <div className="mt-6">
        <Link className="btn" href="/">Go home</Link>
      </div>
    </div>
  )
}


