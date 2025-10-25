"use client"

import { useState } from "react"

const ContactPage = () => {
  const [sent, setSent] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSent(true)
  }

  if (sent) {
    return (
      <div className="text-center py-20">
        <h2 className="text-3xl font-bold mb-4">Message Sent!</h2>
        <p>We’ll get back to you shortly.</p>
      </div>
    )
  }

  return (
    <div className="px-6 md:px-12 py-10 max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold mb-6 text-center">Contact Us</h1>
      <form onSubmit={handleSubmit} className="space-y-4 bg-white p-6 rounded-xl shadow">
        <input
          type="text"
          placeholder="Your Name"
          required
          className="w-full border rounded-md p-3"
        />
        <input
          type="email"
          placeholder="Your Email"
          required
          className="w-full border rounded-md p-3"
        />
        <textarea
          placeholder="Your Message"
          required
          className="w-full border rounded-md p-3 h-32"
        />
        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-3 rounded-md font-semibold hover:bg-blue-700"
        >
          Send Message
        </button>
      </form>
    </div>
  )
}

export default ContactPage
