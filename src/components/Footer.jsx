import { useEffect } from 'react'

const Footer = () => {
  useEffect(() => {
    // Update year in footer
    const yearElement = document.getElementById('year')
    if (yearElement) {
      yearElement.textContent = new Date().getFullYear()
    }
  }, [])

  return (
    <footer className="bg-gray-900 text-white">
      <div className="container py-8">
        <div className="flex flex-col md:flex-row items-center justify-between">
          <p className="text-sm text-gray-400">
            © <span id="year">{new Date().getFullYear()}</span> Footflex General Trading LLC. All rights reserved.
          </p>
          <a 
            href="/admin" 
            className="sr-only"
            aria-label="Staff login"
          >
            Staff Login
          </a>
        </div>
      </div>
    </footer>
  )
}

export default Footer
