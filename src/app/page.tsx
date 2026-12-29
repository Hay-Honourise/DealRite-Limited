'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { ArrowRight, ArrowLeft, ShieldCheck, Zap, Heart, Home, MapPin, Play, X, Send, CheckCircle, AlertCircle, Sparkles, Calendar, Images, Waves, TreePine } from 'lucide-react'
import Image from 'next/image'
import { motion, AnimatePresence } from 'framer-motion'

type AllocationVideo = {
  id: 'coastal' | 'ownfarm'
  title: string
  category: string
  badge: string
  location: string
  description: string
  src: string
  thumbnail: string
  galleryHref: string
}

const ALLOCATION_VIDEOS: AllocationVideo[] = [
  {
    id: 'coastal',
    title: 'Coastal Residence',
    category: 'Residential Estate',
    badge: 'Latest Allocation',
    location: 'Moniya — Iseyin Road, Ibadan',
    description: 'Watch highlights from our Coastal Residence physical allocation ceremony and verified plot handovers.',
    src: '/coastal_residence_video.mp4',
    thumbnail: '/coastal_prelaunch.jpg',
    galleryHref: '/news/allocation/coastal',
  },
  {
    id: 'ownfarm',
    title: 'OwnFarm Estate',
    category: 'Agro-Real Estate',
    badge: 'Farm Allocation',
    location: 'Fiditi, Ibadan — Oyo Road',
    description: 'Watch highlights from our OwnFarm Estate physical allocation and investor site handover ceremony.',
    src: '/DealRite-homepage-video.mp4',
    thumbnail: '/ownfarm_phase2.jpg',
    galleryHref: '/news/allocation/ownfarm',
  },
]

export default function HomePage() {
  const [isVideoOpen, setIsVideoOpen] = useState(false)
  const [selectedAllocationId, setSelectedAllocationId] = useState<AllocationVideo['id'] | null>(null)
  const [isAnniversaryOpen, setIsAnniversaryOpen] = useState(false)
  const [firstName, setFirstName] = useState('')
  const [email, setEmail] = useState('')
  const [subscribeStatus, setSubscribeStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [subscribeMessage, setSubscribeMessage] = useState('')

  const activeAllocation = ALLOCATION_VIDEOS.find((v) => v.id === selectedAllocationId) ?? null

  const closeVideoModal = () => {
    setIsVideoOpen(false)
    setSelectedAllocationId(null)
  }

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsAnniversaryOpen(true)
    }, 7000)
    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    if (!isAnniversaryOpen && !isVideoOpen) return
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (isVideoOpen) {
          closeVideoModal()
        } else if (isAnniversaryOpen) {
          setIsAnniversaryOpen(false)
        }
      }
    }
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [isAnniversaryOpen, isVideoOpen])

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!email) return

    setSubscribeStatus('loading')
    setSubscribeMessage('')

    try {
      const response = await fetch('/api/newsletter', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ firstName, email }),
      })

      const data = await response.json()

      if (!response.ok) {
        setSubscribeStatus('error')
        setSubscribeMessage(data.error || 'Something went wrong. Please try again.')
      } else {
        setSubscribeStatus('success')
        setSubscribeMessage('Thank you for subscribing!')
        setFirstName('')
        setEmail('')
      }
    } catch (error) {
      console.error('Newsletter error:', error)
      setSubscribeStatus('error')
      setSubscribeMessage('Failed to connect to the server. Please try again later.')
    }
  }

  const reviews = [
    {
      stars: 5,
      quote: "Owning land felt like a distant dream, especially since my parents didn't have that opportunity. Thanks to DealRite Realty, I'm now a proud landowner at a young age. I look forward to expanding my portfolio with them!",
      author: "Stephanie"
    },
    {
      stars: 5,
      quote: "I picked up my mum's land documents and was impressed by DealRite Realty's amazing customer service. They deliver exactly what they promise, and documents are ready within the agreed timeframe.",
      author: "Omotoyosi"
    },
    {
      stars: 5,
      quote: "I'm so glad I partnered with DealRite Realty for my first land purchase. I couldn't believe how fast and flexible the payment plan was!",
      author: "Olamidotun Bakare"
    },
    {
      stars: 5,
      quote: "I was allocated my land today and now have verified physical evidence of my ownership. Anyone who hasn't invested with DealRite Realty is missing out!",
      author: "Aaron Samuel"
    }
  ]

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center pt-20 overflow-hidden">
        <div className="absolute inset-0 bg-slate-900">
          <video 
            autoPlay 
            loop 
            muted 
            playsInline 
            className="w-full h-full object-cover opacity-50"
          >
            <source src="/DealRite-homepage-video.mp4" type="video/mp4" />
          </video>
        </div>
        <div className="relative z-10 container mx-auto px-4 md:px-8 text-center text-white">
          <h1 className="text-5xl md:text-7xl font-extrabold mb-6 tracking-tight leading-tight">
            The Path to Finding a <span className="text-orange-500">Luxurious</span> Lifestyle
          </h1>
          <p className="text-lg md:text-2xl text-slate-200 mb-10 max-w-2xl mx-auto font-medium">
            ... Your Right Investment Deal
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link 
              href="/projects" 
              className="w-full sm:w-auto bg-orange-600 text-white px-8 py-4 rounded-full font-semibold hover:bg-orange-700 transition flex items-center justify-center gap-2 shadow-lg shadow-orange-600/30"
            >
              Explore Our Projects <ArrowRight className="w-5 h-5" />
            </Link>
            
            <button 
              onClick={() => {
                setSelectedAllocationId(null)
                setIsVideoOpen(true)
              }}
              className="w-full sm:w-auto bg-slate-900/60 backdrop-blur-md text-white border border-slate-700 px-8 py-4 rounded-full font-semibold hover:bg-slate-800 transition flex items-center justify-center gap-2 cursor-pointer"
            >
              Watch Our Allocation <Play className="w-5 h-5 fill-orange-500 text-orange-500" />
            </button>
            
            <Link 
              href="https://surveyheart.com/form/6a55732b49d3efd14c713a53" 
              target="_blank"
              className="w-full sm:w-auto bg-white text-slate-900 px-8 py-4 rounded-full font-semibold hover:bg-slate-100 transition flex items-center justify-center gap-2 shadow-md"
            >
              Book A Free Inspection.
            </Link>
          </div>
        </div>

        {/* Scroll Down Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 cursor-pointer group">
          <span className="text-xs font-bold uppercase tracking-widest text-slate-300 select-none group-hover:text-white transition duration-300">
            Our Projects
          </span>
          <button 
            onClick={() => {
              const element = document.getElementById('projects')
              element?.scrollIntoView({ behavior: 'smooth' })
            }}
            aria-label="Scroll to Projects"
            className="relative w-12 h-12 flex items-center justify-center"
          >
            {/* Blinking/pulsing outer ring */}
            <span className="absolute inset-0 rounded-full border border-orange-500/40 animate-ping opacity-75"></span>
            {/* Pulsing inner ring */}
            <span className="absolute inset-2 rounded-full border border-orange-400/60 animate-pulse"></span>
            {/* Solid inner circle with arrow */}
            <span className="relative w-8 h-8 rounded-full bg-slate-900/80 border border-slate-700/50 flex items-center justify-center group-hover:bg-orange-600 group-hover:border-orange-500 transition duration-300 shadow-lg">
              <span className="text-orange-500 font-extrabold group-hover:text-white transition duration-300">
                ↓
              </span>
            </span>
          </button>
        </div>
      </section>

      {/* 1st Anniversary Modal */}
      <AnimatePresence>
        {isAnniversaryOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setIsAnniversaryOpen(false)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="anniversary-modal-title"
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 backdrop-blur-md p-4 sm:p-6 overflow-y-auto"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              transition={{ type: 'spring', stiffness: 320, damping: 28 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl my-auto rounded-3xl overflow-hidden bg-white shadow-2xl border border-white/15 ring-1 ring-black/10 grid grid-cols-1 md:grid-cols-12"
            >
              {/* Close Button */}
              <button
                type="button"
                onClick={() => setIsAnniversaryOpen(false)}
                aria-label="Close anniversary modal"
                className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-slate-900/70 hover:bg-[#FC6600] text-white backdrop-blur-md border border-white/20 flex items-center justify-center transition-all duration-200 hover:rotate-90 cursor-pointer shadow-lg focus:outline-none focus:ring-2 focus:ring-[#FC6600]"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Left Pane: Full Anniversary Artwork */}
              <div className="md:col-span-7 bg-gradient-to-br from-orange-50/80 via-white to-amber-50/70 p-4 sm:p-6 flex items-center justify-center">
                <div className="w-full rounded-2xl overflow-hidden shadow-md border border-orange-100/80 bg-white">
                  <Image
                    src="/1year.jpeg"
                    alt="DealRite Realty Limited 1 Year Anniversary"
                    width={900}
                    height={1080}
                    sizes="(max-width: 768px) 92vw, 480px"
                    className="w-full h-auto max-h-[60vh] md:max-h-[78vh] object-contain mx-auto block"
                    priority
                  />
                </div>
              </div>

              {/* Right Pane: Executive Message & Actions */}
              <div className="md:col-span-5 bg-[#0c1d33] text-white p-6 sm:p-8 flex flex-col justify-between relative overflow-hidden">
                <div className="absolute -top-24 -right-24 w-56 h-56 bg-[#FC6600]/20 rounded-full blur-3xl pointer-events-none" />
                <div className="absolute -bottom-24 -left-24 w-56 h-56 bg-[#FFBF00]/10 rounded-full blur-3xl pointer-events-none" />

                <div className="relative z-10 space-y-5">
                  <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FC6600]/15 border border-[#FC6600]/35 text-[#FFBF00] text-xs font-extrabold uppercase tracking-widest">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>1st Year Milestone</span>
                  </div>

                  <div className="space-y-2.5">
                    <h2
                      id="anniversary-modal-title"
                      className="text-2xl sm:text-3xl font-extrabold tracking-tight leading-tight text-white"
                    >
                      Celebrating 1 Year of Real Value
                    </h2>
                    <p className="text-slate-300 text-sm leading-relaxed">
                      Thank you to our valued clients, investors, and sales partners for making our first year extraordinary—building lands, dreams, and lasting wealth together.
                    </p>
                  </div>

                  <div className="space-y-2.5 pt-2 border-t border-slate-800/90 text-xs font-medium text-slate-200">
                    <div className="flex items-center gap-2.5">
                      <CheckCircle className="w-4 h-4 text-[#FFBF00] shrink-0" />
                      <span>Verified Titles &amp; Instant Physical Allocations</span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <CheckCircle className="w-4 h-4 text-[#FFBF00] shrink-0" />
                      <span>High-Growth Residential &amp; Agro-Real Estate</span>
                    </div>
                  </div>
                </div>

                <div className="relative z-10 space-y-3 pt-6 mt-6 border-t border-slate-800/90">
                  <Link
                    href="/projects"
                    onClick={() => setIsAnniversaryOpen(false)}
                    className="w-full bg-gradient-to-r from-[#FC6600] to-orange-500 hover:brightness-110 text-white font-bold py-3.5 px-5 rounded-xl shadow-lg shadow-orange-600/25 transition flex items-center justify-center gap-2 text-sm"
                  >
                    Explore Our Projects <ArrowRight className="w-4 h-4" />
                  </Link>

                  <Link
                    href="https://surveyheart.com/form/6a55732b49d3efd14c713a53"
                    target="_blank"
                    onClick={() => setIsAnniversaryOpen(false)}
                    className="w-full bg-white/10 hover:bg-white/15 border border-white/15 text-white font-semibold py-3 px-5 rounded-xl transition flex items-center justify-center gap-2 text-sm"
                  >
                    <Calendar className="w-4 h-4 text-[#FFBF00]" />
                    Book A Free Inspection
                  </Link>

                  <button
                    type="button"
                    onClick={() => setIsAnniversaryOpen(false)}
                    className="w-full text-center text-xs font-semibold text-slate-400 hover:text-white transition pt-1 cursor-pointer"
                  >
                    Continue to Website
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Allocation Video Selection & Player Modal */}
      <AnimatePresence>
        {isVideoOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={closeVideoModal}
            role="dialog"
            aria-modal="true"
            aria-labelledby="allocation-modal-title"
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 backdrop-blur-md p-4 sm:p-6 overflow-y-auto"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              transition={{ type: 'spring', stiffness: 320, damping: 28 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl my-auto bg-[#0c1d33] rounded-3xl overflow-hidden shadow-2xl border border-slate-700/60 text-white"
            >
              {/* Decorative ambient glow */}
              <div className="absolute -top-24 -right-24 w-64 h-64 bg-[#FC6600]/15 rounded-full blur-3xl pointer-events-none" />
              <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-[#FFBF00]/10 rounded-full blur-3xl pointer-events-none" />

              {/* Modal Header */}
              <div className="relative z-10 flex items-start sm:items-center justify-between gap-4 px-5 sm:px-7 py-5 border-b border-slate-800/90">
                <div className="min-w-0">
                  {activeAllocation ? (
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => setSelectedAllocationId(null)}
                        className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-white transition cursor-pointer shrink-0"
                        aria-label="Back to allocation selection"
                      >
                        <ArrowLeft className="w-4 h-4" />
                      </button>
                      <div className="min-w-0">
                        <h2
                          id="allocation-modal-title"
                          className="text-lg sm:text-xl font-extrabold tracking-tight truncate"
                        >
                          {activeAllocation.title} Allocation
                        </h2>
                        <p className="text-xs sm:text-sm text-slate-300 flex items-center gap-1.5 truncate">
                          <MapPin className="w-3.5 h-3.5 text-[#FFBF00] shrink-0" />
                          <span>{activeAllocation.location}</span>
                        </p>
                      </div>
                    </div>
                  ) : (
                    <div>
                      <span className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-widest text-[#FFBF00] mb-1">
                        <Play className="w-3 h-3 fill-[#FFBF00]" />
                        Physical Allocation Highlights
                      </span>
                      <h2
                        id="allocation-modal-title"
                        className="text-xl sm:text-2xl font-extrabold tracking-tight"
                      >
                        Watch Our Allocation
                      </h2>
                      <p className="text-xs sm:text-sm text-slate-300 mt-0.5">
                        Select an estate below to watch verified highlights from our physical allocation ceremony.
                      </p>
                    </div>
                  )}
                </div>

                <button
                  type="button"
                  onClick={closeVideoModal}
                  aria-label="Close allocation video modal"
                  className="w-10 h-10 rounded-full bg-white/10 hover:bg-[#FC6600] text-white border border-white/15 flex items-center justify-center transition-all duration-200 hover:rotate-90 cursor-pointer shrink-0 focus:outline-none focus:ring-2 focus:ring-[#FC6600]"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Modal Body */}
              <div className="relative z-10">
                <AnimatePresence mode="wait">
                  {!activeAllocation ? (
                    <motion.div
                      key="selector"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.2 }}
                      className="p-5 sm:p-7"
                    >
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                        {ALLOCATION_VIDEOS.map((item) => {
                          const isCoastal = item.id === 'coastal'
                          return (
                            <button
                              key={item.id}
                              type="button"
                              onClick={() => setSelectedAllocationId(item.id)}
                              className="group text-left rounded-2xl overflow-hidden bg-slate-900/90 border border-slate-700/70 hover:border-[#FC6600] transition-all duration-300 shadow-lg hover:shadow-orange-600/20 flex flex-col cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#FC6600]"
                            >
                              {/* Thumbnail Preview */}
                              <div className="relative w-full aspect-[16/10] overflow-hidden bg-slate-800">
                                <Image
                                  src={item.thumbnail}
                                  alt={`${item.title} allocation video preview`}
                                  fill
                                  sizes="(max-width: 768px) 92vw, 420px"
                                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/35 to-slate-950/15" />

                                {/* Top Badges */}
                                <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                                  <span
                                    className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider shadow-md ${
                                      isCoastal
                                        ? 'bg-[#FC6600] text-white'
                                        : 'bg-emerald-600 text-white'
                                    }`}
                                  >
                                    {isCoastal ? (
                                      <Waves className="w-3.5 h-3.5" />
                                    ) : (
                                      <TreePine className="w-3.5 h-3.5" />
                                    )}
                                    {item.badge}
                                  </span>
                                </div>

                                {/* Center Play Icon */}
                                <div className="absolute inset-0 flex items-center justify-center">
                                  <span className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-md border border-white/40 flex items-center justify-center group-hover:bg-[#FC6600] group-hover:border-[#FC6600] group-hover:scale-110 transition-all duration-300 shadow-2xl">
                                    <Play className="w-7 h-7 fill-white text-white ml-0.5" />
                                  </span>
                                </div>

                                <div className="absolute bottom-3 left-4 right-4">
                                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#FFBF00]">
                                    {item.category}
                                  </p>
                                  <h3 className="text-xl font-extrabold text-white tracking-tight">
                                    {item.title}
                                  </h3>
                                </div>
                              </div>

                              {/* Card Body */}
                              <div className="p-4 sm:p-5 flex flex-col flex-grow gap-3">
                                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed flex-grow">
                                  {item.description}
                                </p>
                                <div className="flex items-center justify-between pt-3 border-t border-slate-800/80 gap-3">
                                  <span className="text-xs text-slate-400 flex items-center gap-1.5 min-w-0 truncate">
                                    <MapPin className="w-3.5 h-3.5 text-orange-400 shrink-0" />
                                    <span className="truncate">{item.location}</span>
                                  </span>
                                  <span className="inline-flex items-center gap-1 text-xs font-bold text-[#FFBF00] group-hover:text-orange-400 shrink-0 transition-colors">
                                    Watch Now
                                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                                  </span>
                                </div>
                              </div>
                            </button>
                          )
                        })}
                      </div>

                      <p className="text-center text-xs text-slate-400 mt-5">
                        Click either estate above to start watching its physical allocation ceremony.
                      </p>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="player"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.2 }}
                    >
                      {/* Quick Switcher Bar */}
                      <div className="flex flex-wrap items-center justify-between gap-3 px-5 sm:px-7 py-3 bg-slate-900/70 border-b border-slate-800/80">
                        <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                          Switch Allocation Video
                        </span>
                        <div className="inline-flex p-1 rounded-full bg-slate-950/80 border border-slate-800">
                          {ALLOCATION_VIDEOS.map((item) => {
                            const isActive = item.id === activeAllocation.id
                            return (
                              <button
                                key={item.id}
                                type="button"
                                onClick={() => setSelectedAllocationId(item.id)}
                                className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all duration-200 cursor-pointer flex items-center gap-1.5 ${
                                  isActive
                                    ? 'bg-[#FC6600] text-white shadow-md shadow-orange-600/30'
                                    : 'text-slate-300 hover:text-white'
                                }`}
                              >
                                {item.id === 'coastal' ? (
                                  <Waves className="w-3.5 h-3.5" />
                                ) : (
                                  <TreePine className="w-3.5 h-3.5" />
                                )}
                                {item.title}
                              </button>
                            )
                          })}
                        </div>
                      </div>

                      {/* Video Frame */}
                      <div className="bg-black w-full aspect-video max-h-[62vh] flex items-center justify-center">
                        <video
                          key={activeAllocation.id}
                          controls
                          autoPlay
                          playsInline
                          className="w-full h-full object-contain"
                        >
                          <source src={activeAllocation.src} type="video/mp4" />
                          Your browser does not support the video tag.
                        </video>
                      </div>

                      {/* Footer Actions */}
                      <div className="px-5 sm:px-7 py-4 bg-[#0c1d33] border-t border-slate-800/90 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
                        <button
                          type="button"
                          onClick={() => setSelectedAllocationId(null)}
                          className="inline-flex items-center justify-center gap-1.5 text-xs font-semibold text-slate-300 hover:text-white transition cursor-pointer"
                        >
                          <ArrowLeft className="w-3.5 h-3.5" />
                          All Allocation Videos
                        </button>
                        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
                          <Link
                            href={activeAllocation.galleryHref}
                            onClick={closeVideoModal}
                            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-xs font-bold text-white transition"
                          >
                            <Images className="w-4 h-4 text-[#FFBF00]" />
                            View Photo Gallery
                          </Link>
                          <Link
                            href="https://surveyheart.com/form/6a55732b49d3efd14c713a53"
                            target="_blank"
                            onClick={closeVideoModal}
                            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#FC6600] hover:bg-orange-700 text-xs font-bold text-white shadow-lg shadow-orange-600/25 transition"
                          >
                            <Calendar className="w-4 h-4" />
                            Book Free Inspection
                          </Link>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Featured Ongoing Projects */}
      <section id="projects" className="py-24 bg-slate-50 scroll-mt-20">
        <div className="container mx-auto px-4 md:px-8">
          <div className="text-center mb-16 max-w-2xl mx-auto">
            <h2 className="text-4xl font-bold text-slate-900 mb-4">Our Ongoing Projects</h2>
            <p className="text-lg text-slate-600">Discover our latest developments designed to bring you high returns and premium living experiences.</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* OwnFarm Estate */}
            <div className="bg-white rounded-3xl overflow-hidden shadow-xl group flex flex-col">
              <div className="relative w-full overflow-hidden shrink-0 bg-white border-b border-slate-100">
                <Image 
                  src="/ownfarm_phase2.jpg"
                  alt="OwnFarm Estate (Phase 2)"
                  width={800}
                  height={1000}
                  className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4 bg-orange-600 text-white px-4 py-1 rounded-full text-sm font-semibold shadow-md">
                  Phase 2 - Currently Selling
                </div>
              </div>
              <div className="p-8 flex flex-col flex-grow">
                <h3 className="text-3xl font-bold text-slate-900 mb-4">OwnFarm Estate (Phase 2)</h3>
                <p className="text-slate-600 mb-6 leading-relaxed flex-grow">
                  Join the lucrative agricultural real estate sector. Purchase your farm plots and let us handle the farming to generate a solid ROI for you.
                </p>
                <div className="space-y-4 mb-8">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-orange-600 shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-semibold text-slate-900">Location</h4>
                      <p className="text-sm text-slate-600">Fiditi, Ibadan - Oyo Rd, Oyo State.</p>
                    </div>
                  </div>
                </div>
                <div className="flex flex-col xl:flex-row gap-3 mt-auto">
                  <Link href="https://surveyheart.com/form/6a55732b49d3efd14c713a53" target="_blank" className="flex-1 text-center bg-slate-900 text-white px-4 py-3 rounded-xl font-medium hover:bg-slate-800 transition whitespace-nowrap">
                    Book A Free Inspection.
                  </Link>
                  <Link href="/faqs#ownfarm" className="flex-1 text-center bg-orange-100 text-orange-600 px-4 py-3 rounded-xl font-medium hover:bg-orange-200 transition">
                    FAQs
                  </Link>
                </div>
              </div>
            </div>

            {/* Coastal Residence */}
            <div className="bg-white rounded-3xl overflow-hidden shadow-xl group flex flex-col">
              <div className="relative w-full overflow-hidden shrink-0 bg-white border-b border-slate-100">
                <Image 
                  src="/coastal_prelaunch.jpg"
                  alt="Coastal Residence"
                  width={800}
                  height={1000}
                  className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4 bg-orange-600 text-white px-4 py-1 rounded-full text-sm font-semibold shadow-md">
                  Pre-Launch - Currently Selling
                </div>
              </div>
              <div className="p-8 flex flex-col flex-grow">
                <h3 className="text-3xl font-bold text-slate-900 mb-4">Coastal Residence</h3>
                <p className="text-slate-600 mb-6 leading-relaxed flex-grow">
                  A premium residential project offering luxurious living. Designed for those who appreciate comfort, modern architecture, and a serene environment.
                </p>
                <div className="space-y-4 mb-8">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-orange-600 shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-semibold text-slate-900">Location</h4>
                      <p className="text-sm text-slate-600">Moniya — Iseyin Road, Ibadan, Oyo State, Nigeria.</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Home className="w-5 h-5 text-orange-600 shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-semibold text-slate-900">Property Types</h4>
                      <p className="text-sm text-slate-600">Premium Modern Residential Homes</p>
                    </div>
                  </div>
                </div>
                <div className="flex flex-col xl:flex-row gap-3 mt-auto">
                  <Link href="https://surveyheart.com/form/6a55732b49d3efd14c713a53" target="_blank" className="flex-1 text-center bg-slate-900 text-white px-4 py-3 rounded-xl font-medium hover:bg-slate-800 transition whitespace-nowrap">
                    Book A Free Inspection.
                  </Link>
                  <Link href="/faqs#coastal" className="flex-1 text-center bg-orange-100 text-orange-600 px-4 py-3 rounded-xl font-medium hover:bg-orange-200 transition">
                    FAQs
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us / Features */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 md:px-8 text-center max-w-5xl">
          <h2 className="text-4xl font-bold text-slate-900 mb-16">Why Choose DealRite?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="flex flex-col items-center">
              <div className="w-20 h-20 bg-orange-50 rounded-2xl flex items-center justify-center text-orange-600 mb-6 transform -rotate-6 hover:rotate-0 transition duration-300">
                <ShieldCheck className="w-10 h-10" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Verified & Secure Land</h3>
              <p className="text-slate-600 leading-relaxed">Every estate is carefully selected with verified documentation and strategic location value.</p>
            </div>
            <div className="flex flex-col items-center">
              <div className="w-20 h-20 bg-orange-50 rounded-2xl flex items-center justify-center text-orange-600 mb-6 transform rotate-6 hover:rotate-0 transition duration-300">
                <Zap className="w-10 h-10" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Hassle-Free Process</h3>
              <p className="text-slate-600 leading-relaxed">From inquiry to allocation, we provide a seamless, transparent experience. No hidden fees. No complications.</p>
            </div>
            <div className="flex flex-col items-center">
              <div className="w-20 h-20 bg-orange-50 rounded-2xl flex items-center justify-center text-orange-600 mb-6 transform -rotate-3 hover:rotate-0 transition duration-300">
                <Heart className="w-10 h-10" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Passionate Support Team</h3>
              <p className="text-slate-600 leading-relaxed">Our team is committed to helping you invest wisely and confidently.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Client Testimonials Section */}
      <section className="py-24 bg-orange-50/50 border-t border-b border-orange-100/30 overflow-hidden">
        <div className="container mx-auto px-4 md:px-8">
          <div className="text-center mb-16 max-w-2xl mx-auto">
            <h2 className="text-4xl font-extrabold text-slate-900 mb-3 tracking-tight">Our Clients Review</h2>
            <p className="text-lg font-semibold text-orange-600">Unlock the Potential of Real Estate Investment</p>
          </div>

          <div className="relative w-full overflow-hidden py-4">
            {/* Edge fade gradients */}
            <div className="absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-orange-50/10 to-transparent z-10 pointer-events-none"></div>
            <div className="absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-orange-50/10 to-transparent z-10 pointer-events-none"></div>

            <div className="flex w-max gap-6 animate-marquee items-center py-4 hover:[animation-play-state:paused]">
              {/* First Set of reviews */}
              {[...Array(10)].map((_, index) => {
                const num = index + 1;
                return (
                  <div 
                    key={`review-1-${num}`} 
                    className="relative h-[380px] w-[260px] shrink-0 rounded-3xl overflow-hidden border border-slate-100 bg-white hover:scale-[1.03] transition duration-300 shadow-xl shadow-orange-950/5"
                  >
                    <Image 
                      src={`/Allocation   ${num}.png`}
                      alt={`Client Review Allocation ${num}`}
                      fill
                      sizes="260px"
                      className="object-contain p-2"
                    />
                  </div>
                )
              })}

              {/* Second Set of reviews for continuous looping */}
              {[...Array(10)].map((_, index) => {
                const num = index + 1;
                return (
                  <div 
                    key={`review-2-${num}`} 
                    className="relative h-[380px] w-[260px] shrink-0 rounded-3xl overflow-hidden border border-slate-100 bg-white hover:scale-[1.03] transition duration-300 shadow-xl shadow-orange-950/5"
                  >
                    <Image 
                      src={`/Allocation   ${num}.png`}
                      alt={`Client Review Allocation ${num}`}
                      fill
                      sizes="260px"
                      className="object-contain p-2"
                    />
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </section>

      {/* CTA & Newsletter Combined Section */}
      <section className="py-24 bg-[#0c1d33] text-white relative overflow-hidden border-t border-slate-800">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,_var(--tw-gradient-stops))] from-orange-600/10 via-transparent to-transparent opacity-40"></div>
        <div className="relative z-10 container mx-auto px-4 md:px-8 max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            
            {/* Left: CTA "Ready to find your next home?" */}
            <div className="text-left space-y-6">
              <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-white leading-tight">
                Ready to find your next home?
              </h2>
              <p className="text-slate-300 text-lg leading-relaxed">
                Get in touch with our expert consultants today and schedule an inspection. Discover premium living and high-return investments.
              </p>
              <Link 
                href="/contact" 
                className="inline-flex items-center gap-2 bg-orange-600 text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-orange-700 transition transform hover:scale-105 shadow-xl shadow-orange-600/30"
              >
                Contact Us Now <ArrowRight className="w-5 h-5" />
              </Link>
            </div>

            {/* Right: Newsletter Form Card */}
            <div className="bg-[#0b1b30]/80 backdrop-blur-md rounded-3xl p-8 md:p-10 border border-slate-800 shadow-2xl relative">
              <span className="text-orange-500 font-bold text-xs uppercase tracking-widest block mb-2">
                Newsletter
              </span>
              <h3 className="text-2xl font-bold text-white mb-2">
                Stay Informed, Stay Ahead
              </h3>
              <h4 className="text-sm font-semibold text-[#FFBF00] mb-4">
                Subscribe for Exclusive Updates
              </h4>
              <p className="text-slate-400 text-sm mb-6 leading-relaxed">
                Be the first to know about our latest land offerings, exciting company news, insightful real estate tips, and special promotions.
              </p>

              <form onSubmit={handleSubscribe} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    type="text"
                    placeholder="First Name"
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    disabled={subscribeStatus === 'loading'}
                    className="w-full px-4 py-3 rounded-xl text-slate-900 bg-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-orange-500 font-medium text-sm transition disabled:opacity-75"
                  />
                  <input
                    type="email"
                    required
                    placeholder="Email Address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    disabled={subscribeStatus === 'loading'}
                    className="w-full px-4 py-3 rounded-xl text-slate-900 bg-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-orange-500 font-medium text-sm transition disabled:opacity-75"
                  />
                </div>
                <button
                  type="submit"
                  disabled={subscribeStatus === 'loading'}
                  className="w-full bg-[#F9A602] hover:bg-[#FC6600] disabled:bg-[#F9A602]/60 text-slate-900 py-3.5 rounded-xl font-bold transition flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-[#F9A602]/10 disabled:cursor-not-allowed text-sm"
                >
                  {subscribeStatus === 'loading' ? 'Subscribing...' : 'Subscribe'}
                  <Send className="w-4 h-4" />
                </button>
              </form>

              {/* Feedback messages */}
              <div className="mt-4 min-h-[24px]">
                <AnimatePresence mode="wait">
                  {subscribeStatus === 'success' && (
                    <motion.div
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -5 }}
                      className="flex items-center gap-2 text-green-400 font-medium text-sm"
                    >
                      <CheckCircle className="w-4 h-4" />
                      {subscribeMessage}
                    </motion.div>
                  )}
                  {subscribeStatus === 'error' && (
                    <motion.div
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -5 }}
                      className="flex items-center gap-2 text-red-400 font-medium text-sm"
                    >
                      <AlertCircle className="w-4 h-4" />
                      {subscribeMessage}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

          </div>
        </div>
      </section>
    </div>
  )
}
