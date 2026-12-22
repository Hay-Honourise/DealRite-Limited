'use client'

import { useState } from 'react'
import Image from 'next/image'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Target,
  Compass,
  ShieldCheck,
  Gem,
  Sparkles,
  CheckCircle2,
  Lightbulb,
  TrendingUp,
  Code2,
  Radio,
  Blocks,
  ExternalLink,
  X,
  MessageSquare
} from 'lucide-react'

type TeamProfile = {
  alias?: string
  headline: string
  summary: string
  highlights: {
    title: string
    description: string
    icon: 'code' | 'radio' | 'blockchain'
  }[]
  portfolioUrl?: string
}

const PROFILE_ICONS = {
  code: Code2,
  radio: Radio,
  blockchain: Blocks,
}

// Team Member Card sub-component
function TeamMemberCard({
  name,
  role,
  image,
  profile
}: {
  name: string
  role: string
  image: string
  profile?: TeamProfile
}) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div
      className={`relative bg-white rounded-3xl p-6 shadow-lg border border-slate-100 hover:shadow-xl transition-all duration-300 group hover:-translate-y-1 ${
        profile ? 'cursor-pointer hover:border-orange-200' : ''
      } ${isOpen ? 'z-40' : 'z-0'}`}
      onMouseEnter={() => profile && setIsOpen(true)}
      onMouseLeave={() => profile && setIsOpen(false)}
      onClick={() => profile && setIsOpen(prev => !prev)}
      onFocus={() => profile && setIsOpen(true)}
      onBlur={(e) => {
        if (profile && !e.currentTarget.contains(e.relatedTarget as Node)) {
          setIsOpen(false)
        }
      }}
      tabIndex={profile ? 0 : undefined}
      role={profile ? 'button' : undefined}
      aria-expanded={profile ? isOpen : undefined}
    >
      <div className="aspect-square w-full rounded-2xl overflow-hidden relative mb-6 bg-slate-50 border border-slate-100 shadow-inner">
        <Image
          src={image}
          alt={name}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
          className="object-cover group-hover:scale-105 transition-transform duration-500"
        />
        {profile && (
          <div className="absolute top-3 right-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-950/75 backdrop-blur-md text-white text-[10px] font-bold uppercase tracking-wider border border-white/15 shadow-sm">
            <MessageSquare className="w-3 h-3 text-[#FFBF00]" />
            <span>Message</span>
          </div>
        )}
      </div>
      <h3 className="font-extrabold text-slate-900 text-lg mb-1 leading-tight tracking-tight">{name}</h3>
      <p className="text-[#FC6600] text-sm font-semibold tracking-wide uppercase">{role}</p>

      {/* Modern Hover Message Box */}
      {profile && (
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, y: 10, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.96 }}
              transition={{ duration: 0.2, ease: 'easeOut' }}
              onClick={(e) => e.stopPropagation()}
              className="absolute bottom-full left-0 right-0 sm:left-auto sm:right-0 md:left-0 md:right-auto lg:left-1/2 lg:-translate-x-1/2 pb-4 w-full sm:w-[330px] md:w-[350px] z-50"
            >
              <div className="relative rounded-2xl rounded-bl-md lg:rounded-bl-2xl bg-[#0c1d33] text-white shadow-2xl border border-slate-700/80 ring-1 ring-white/10">
                {/* Speech-bubble pointer tail */}
                <div className="hidden lg:block absolute -bottom-2 left-1/2 -translate-x-1/2 w-4 h-4 bg-[#0c1d33] border-r border-b border-slate-700/80 rotate-45" />
                <div className="lg:hidden absolute -bottom-2 right-8 md:right-auto md:left-8 w-4 h-4 bg-[#0c1d33] border-r border-b border-slate-700/80 rotate-45" />

                {/* Message Box Top Bar */}
                <div className="flex items-center justify-between px-4 py-3 border-b border-slate-800/90 bg-slate-900/60 rounded-t-2xl">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className="relative w-8 h-8 rounded-full overflow-hidden shrink-0 border border-[#FC6600]/60">
                      <Image
                        src={image}
                        alt={name}
                        fill
                        sizes="32px"
                        className="object-cover"
                      />
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5">
                        <span className="w-2 h-2 rounded-full bg-emerald-400 shrink-0" />
                        <p className="text-xs font-bold text-white truncate">{name}</p>
                      </div>
                      <p className="text-[10px] text-[#FFBF00] font-semibold truncate">{profile.headline}</p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setIsOpen(false)}
                    aria-label="Close message box"
                    className="sm:hidden p-1 rounded-full bg-white/10 hover:bg-white/20 text-slate-300 hover:text-white transition"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>

                {/* Chat Bubble Body */}
                <div className="p-4 space-y-3">
                  <div className="bg-white/10 border border-white/10 rounded-2xl rounded-tl-sm p-3.5 text-xs text-slate-100 leading-relaxed space-y-2.5">
                    <p>{profile.summary}</p>
                    <ul className="space-y-2 pt-1">
                      {profile.highlights.map((item, i) => {
                        const IconComponent = PROFILE_ICONS[item.icon]
                        return (
                          <li key={i} className="flex items-start gap-2.5">
                            <span className="w-6 h-6 rounded-lg bg-[#FC6600]/20 text-[#FFBF00] flex items-center justify-center shrink-0 mt-0.5">
                              <IconComponent className="w-3.5 h-3.5" />
                            </span>
                            <div>
                              <span className="font-bold text-white block">{item.title}</span>
                              <span className="text-[11px] text-slate-300 leading-snug block">{item.description}</span>
                            </div>
                          </li>
                        )
                      })}
                    </ul>
                  </div>

                  {/* Message Footer */}
                  <div className="flex items-center justify-between text-[11px] px-1">
                    <span className="text-slate-400 font-medium">IT &amp; System Manager</span>
                    {profile.portfolioUrl && (
                      <a
                        href={profile.portfolioUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-bold text-[#FFBF00] hover:text-orange-400 transition-colors"
                      >
                        <span>Portfolio</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      )}
    </div>
  )
}

export default function AboutPage() {
  const stats = [
    { value: '100+', label: 'Clients' },
    { value: '500+', label: 'Sales Partners' },
    { value: '3', label: 'Projects' },
    { value: '2', label: 'Locations' }
  ]

  const values = [
    {
      title: 'Trust',
      desc: 'We earn confidence through honesty, transparency, and keeping our word.',
      icon: ShieldCheck
    },
    {
      title: 'Value',
      desc: "Every opportunity we offer is selected with our clients' long-term success in mind.",
      icon: Gem
    },
    {
      title: 'Excellence',
      desc: 'We are committed to delivering exceptional service and maintaining high standards in everything we do.',
      icon: Sparkles
    },
    {
      title: 'Integrity',
      desc: 'We do what is right, even when no one is watching.',
      icon: CheckCircle2
    },
    {
      title: 'Innovation',
      desc: 'We embrace fresh ideas and modern solutions to create better investment experiences.',
      icon: Lightbulb
    },
    {
      title: 'Growth',
      desc: 'We believe real estate should help people build wealth, create opportunities, and secure a better future.',
      icon: TrendingUp
    }
  ]

  const team = [
    {
      name: 'Adegoke Faith (GokeProperties)',
      role: 'Director of Operations',
      image: '/Goke.jpeg',
      fallback: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?fit=crop&w=400&h=400&q=80'
    },
    {
      name: 'Oyebade Tosin (Investor Tee)',
      role: 'Director of Strategy, Growth & Investment',
      image: '/oyebade.jpeg',
      fallback: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?fit=crop&w=400&h=400&q=80'
    },
    {
      name: 'Fatoye Ifeoluwa',
      role: 'Human Resources Manager',
      image: '/Fatoye1.jpeg',
      fallback: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?fit=crop&w=400&h=400&q=80'
    },
    {
      name: 'Julius Emmanuel Adeniyi',
      role: 'Social Media Manager',
      image: '/julius.jpeg',
      fallback: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?fit=crop&w=400&h=400&q=80'
    },
    {
      name: 'David Precious Imebong',
      role: 'Customer Relations Officer',
      image: '/precious2.jpeg',
      fallback: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?fit=crop&w=400&h=400&q=80'
    },
    {
      name: 'Oreoluwa Kolawole',
      role: 'Client Education Lead',
      image: '/oreoluwa1.jpeg',
      fallback: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?fit=crop&w=400&h=400&q=80'
    },
    {
      name: 'Esther Tolulope Akindele',
      role: 'Media Head',
      image: '/Adeniyi .jpeg',
      fallback: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?fit=crop&w=400&h=400&q=80'
    },
    {
      name: 'Ogunleye Oluwole',
      role: 'Trainings and Communications Lead',
      image: '/Ogunleye.jpeg',
      fallback: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?fit=crop&w=400&h=400&q=80'
    },
    {
      name: 'Akindele Esther',
      role: 'Team Welfare Manager',
      image: '/akindele.jpeg',
      fallback: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?fit=crop&w=400&h=400&q=80'
    },
    {
      name: 'Razaq Hammed Abiola (Hay-Honourise)',
      role: 'IT and System Manager',
      image: '/Razaq.jpeg',
      fallback: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?fit=crop&w=400&h=400&q=80',
      profile: {
        headline: 'IT & System Manager • Software & Telecom Engineer',
        summary:
          'Multidisciplinary engineer leading DealRite’s digital platforms, system reliability, and modern web infrastructure.',
        highlights: [
          {
            title: 'Full-Stack Web Developer',
            description:
              'Architects and builds scalable web applications, REST APIs, databases, and responsive user interfaces.',
            icon: 'code' as const
          },
          {
            title: 'RAN Engineer at Huawei',
            description:
              'Specializes in Radio Access Network engineering, telecom infrastructure deployment, and network optimization.',
            icon: 'radio' as const
          },
          {
            title: 'Blockchain Developer',
            description:
              'Develops smart contracts, decentralized applications, and secure Web3 integrations.',
            icon: 'blockchain' as const
          }
        ],
        portfolioUrl: 'https://hay-honourise.github.io/Abdulrazaq/'
      }
    }
  ]

  return (
    <div className="w-full min-h-screen bg-white">
      {/* Hero Header Section */}
      <section className="relative pt-36 pb-24 bg-[#0c1d33] text-white overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-orange-600/15 via-transparent to-transparent opacity-60"></div>
        <div className="relative z-10 container mx-auto px-4 md:px-8 max-w-5xl text-center">
          <span className="text-[#FFBF00] font-extrabold text-sm tracking-widest uppercase block mb-3">
            Who We Are
          </span>
          <h1 className="text-4xl md:text-6xl font-extrabold mb-6 tracking-tight leading-tight">
            ABOUT DEALRITE
          </h1>
          <div className="h-1.5 w-24 bg-[#FC6600] mx-auto rounded-full"></div>
        </div>
      </section>

      {/* Story & Image Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 md:px-8 max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">

            {/* Left Column: Origin Story Text */}
            <div className="lg:col-span-6 space-y-6 text-slate-600 leading-relaxed text-base md:text-lg">
              <p className="font-semibold text-[#000000] text-lg md:text-xl border-l-4 border-[#FC6600] pl-4">
                Founded on September 8, 2025, DealRite was established with a simple but powerful goal: to help people make smarter real estate decisions and build lasting wealth through opportunities they can trust.
              </p>
              <p>
                Based in Ibadan, Oyo State Nigeria, we specialize in land sales, land banking, agro-real estate investments, and strategic property opportunities in high-growth locations. Beyond transactions, we are committed to educating and guiding our clients, helping them understand the value of real estate and make informed investment decisions with confidence.
              </p>
              <p>
                At DealRite, we understand that buying property is more than acquiring land—it is securing a future, preserving wealth, and creating opportunities for generations to come. That is why we focus on delivering real value through carefully selected investment opportunities backed by professional guidance and a commitment to excellence.
              </p>
              <p>
                What sets us apart is our approach. While we are a young and innovative company, our leadership team brings valuable industry experience and a deep understanding of the real estate market. We combine fresh thinking with proven expertise to identify opportunities that create meaningful returns for our clients.
              </p>
              <p className="text-slate-800 font-medium">
                We are passionate about doing real estate the right way—built on trust, transparency, integrity, and results. The confidence our clients place in us and the positive experiences they share continue to drive our growth and reinforce our commitment to excellence and to this end is why we often say <span className="text-[#FC6600] font-bold">REAL ESTATE = REAL VALUE</span> and we are focused on delivering that all the time.
              </p>
            </div>

            {/* Right Column: Custom Property Image */}
            <div className="lg:col-span-6 w-full rounded-3xl overflow-hidden shadow-2xl border border-slate-100 bg-slate-50">
              <Image
                src="/groupa2.jpeg"
                alt="DealRite Group Photo"
                width={2560}
                height={1760}
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="w-full h-auto object-contain block"
                priority
              />
            </div>

          </div>

          {/* Stats Bar */}
          <div className="mt-20 bg-slate-50 rounded-3xl border border-slate-100 p-8 shadow-sm">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center divide-y md:divide-y-0 md:divide-x divide-slate-200">
              {stats.map((stat, idx) => (
                <div key={idx} className={`pt-6 md:pt-0 ${idx === 0 ? '' : 'pt-6 md:pt-0'}`}>
                  <span className="block text-4xl md:text-5xl font-black text-[#FC6600] mb-2">
                    {stat.value}
                  </span>
                  <span className="block text-xs md:text-sm font-extrabold uppercase tracking-widest text-slate-800">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* Mission & Vision statements */}
      <section className="py-20 bg-slate-50 border-t border-b border-slate-100">
        <div className="container mx-auto px-4 md:px-8 max-w-5xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">

            {/* Mission card */}
            <div className="bg-white p-8 md:p-10 rounded-3xl shadow-lg border border-slate-100 relative group overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-[#FC6600]/5 rounded-bl-full transition-all duration-300 group-hover:scale-110"></div>
              <div className="w-14 h-14 bg-orange-50 rounded-2xl flex items-center justify-center text-[#FC6600] mb-6">
                <Target className="w-7 h-7" />
              </div>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">Our Mission</h2>
              <p className="text-slate-600 leading-relaxed font-medium">
                We empower young people and aspiring investors with accessible real estate opportunities, professional guidance and the knowledge they need to make informed property investment decisions, build wealth and secure their future.
              </p>
            </div>

            {/* Vision card */}
            <div className="bg-white p-8 md:p-10 rounded-3xl shadow-lg border border-slate-100 relative group overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-[#F9A602]/5 rounded-bl-full transition-all duration-300 group-hover:scale-110"></div>
              <div className="w-14 h-14 bg-orange-50 rounded-2xl flex items-center justify-center text-[#F9A602] mb-6">
                <Compass className="w-7 h-7" />
              </div>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">Our Vision</h2>
              <p className="text-slate-600 leading-relaxed font-medium">
                To become a leading and most trusted real estate company, raising a generation of financially empowered young individuals through accessible property ownership and smart real estate investments.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* Core Values Section */}
      <section className="py-24">
        <div className="container mx-auto px-4 md:px-8 max-w-6xl">
          <div className="text-center mb-16 max-w-2xl mx-auto">
            <span className="text-[#FC6600] font-extrabold text-sm tracking-widest uppercase block mb-3">
              Core Principles
            </span>
            <h2 className="text-4xl font-extrabold text-slate-900 tracking-tight">
              OUR CORE VALUES
            </h2>
            <div className="h-1 w-16 bg-[#F9A602] mx-auto rounded-full mt-4"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {values.map((val, idx) => (
              <div key={idx} className="bg-white rounded-3xl p-8 border border-slate-100 shadow-md flex gap-5 hover:shadow-lg transition-all duration-300">
                <div className="w-12 h-12 rounded-xl bg-orange-50 flex items-center justify-center text-[#FC6600] shrink-0">
                  <val.icon className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-slate-900 mb-2">{val.title}</h3>
                  <p className="text-slate-600 text-sm leading-relaxed">{val.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team / Leadership section */}
      <section className="py-24 bg-slate-50 border-t border-slate-100">
        <div className="container mx-auto px-4 md:px-8 max-w-6xl">
          <div className="text-center mb-16 max-w-2xl mx-auto">
            <span className="text-[#FC6600] font-extrabold text-sm tracking-widest uppercase block mb-3">
              Leadership
            </span>
            <h2 className="text-4xl font-extrabold text-slate-900 tracking-tight">
              The Hearts Behind Your Dreams
            </h2>
            <div className="h-1 w-16 bg-[#F9A602] mx-auto rounded-full mt-4"></div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
            {team.map((member, idx) => (
              <TeamMemberCard
                key={idx}
                name={member.name}
                role={member.role}
                image={member.image}
                profile={member.profile}
              />
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
