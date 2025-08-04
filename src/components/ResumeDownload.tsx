'use client'

export default function ResumeDownload() {
  return (
    <div className="text-center py-12 bg-black">
      <a
        href="/Aditya_Resume.pdf"
        download
        className="inline-block px-6 py-3 bg-cyan-600 text-white font-bold rounded-full hover:bg-cyan-700 transition"
      >
        Download Resume
      </a>
    </div>
  )
}
