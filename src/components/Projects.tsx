'use client'

import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation, Pagination, Autoplay } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'

const projects = [
  {
    title: 'PDF-Chats!',
    desc: 'An AI RAG Chatbot for PDF files',
    img: '/pdfchat.png',
  },
  {
    title: 'AI Financial Agent',
    desc: 'An intelligent assistant for real-time stock analysis and financial insights',
    img: '/stocks.png',
  },
  {
    title: 'Expense Tracker',
    desc: 'Budget visualizer app with KPI scorecards and analysis',
    img: 'https://source.unsplash.com/random/800x600?finance',
  },
]

export default function Projects() {
  return (
    <section className="min-h-screen px-4 sm:px-8 py-20 bg-black text-center">
      <h2 className="text-3xl sm:text-4xl font-bold mb-8">Projects</h2>

      <Swiper
        modules={[Navigation, Pagination, Autoplay]}
        spaceBetween={50}
        slidesPerView={1}
        navigation
        pagination={{ clickable: true }}
        autoplay={{ delay: 5000 }}
      >
        {projects.map((project) => (
          <SwiperSlide key={project.title}>
            <div className="max-w-4xl mx-auto p-4 sm:p-6 rounded-xl bg-white/5 text-white">
              <img
                src={project.img}
                alt={project.title}
                className="rounded-lg mb-4 object-cover w-full h-40 sm:h-64"
              />
              <h3 className="text-xl sm:text-2xl font-semibold">{project.title}</h3>
              <p className="mt-2 text-gray-300">{project.desc}</p>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  )
}
