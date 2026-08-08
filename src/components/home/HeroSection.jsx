import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import HeroProducts from './HeroProducts'
import { heroSlides } from '../../data/heroSlides'

const HeroSection = () => {
  const navigate = useNavigate()

  const [fadeIn, setFadeIn] = useState(true)
  const [heroIndex, setHeroIndex] = useState(0)
  const slide = heroSlides[heroIndex]

  useEffect(() => {
    const timer = setInterval(() => {
      setFadeIn(false)
      setTimeout(() => {
        setHeroIndex((i) => (i + 1) % heroSlides.length)
        setFadeIn(true)
      }, 400)
    }, 4000)
    return () => clearInterval(timer)
  }, [])
  return (
    <section className='relative min-h-screen flex items-center mesh-bg overflow-hidden'>
      {/* Animated orbs */}
      <div className='absolute inset-0 pointer-events-none'>
        <div
          className='absolute top-1/4 left-1/4 w-96 h-96 rounded-full animate-pulse-slow'
          style={{
            background:
              'radial-gradient(circle, rgba(124,58,237,0.15) 0%, transparent 70%)',
            filter: 'blur(40px)',
          }}
        />
        <div
          className='absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full animate-pulse-slow'
          style={{
            background:
              'radial-gradient(circle, rgba(0,240,255,0.1) 0%, transparent 70%)',
            filter: 'blur(40px)',
            animationDelay: '2s',
          }}
        />
        <div
          className='absolute top-1/2 left-1/2 w-64 h-64 rounded-full'
          style={{
            background:
              'radial-gradient(circle, rgba(204,255,0,0.06) 0%, transparent 70%)',
            filter: 'blur(60px)',
            transform: 'translate(-50%,-50%)',
          }}
        />
      </div>

      <div className='relative z-10 max-w-7xl mx-auto px-6 py-20 w-full'>
        <div className='grid lg:grid-cols-2 gap-12 items-center'>
          <div>
            {/* Tag */}
            <div className='inline-flex items-center gap-2 px-4 py-2 rounded-full mb-8 badge-neon text-xs font-mono font-bold uppercase tracking-wider'>
              <span className='w-2 h-2 rounded-full bg-[#f0f0f5] animate-pulse-slow' />
              New Drop — December 2024
            </div>

            {/* Headline */}
            <h1
              className='font-display leading-none mb-6 transition-all duration-400'
              style={{
                fontSize: 'clamp(3.5rem, 9vw, 7rem)',
                color: fadeIn ? '#F0F0F5' : 'transparent',
                whiteSpace: 'pre-line',
              }}
            >
              {slide.title}
            </h1>

            {/* Quote */}
            <p
              className='font-display text-xl mb-4 transition-all duration-400'
              style={{
                color: fadeIn ? slide.accent : 'transparent',
                textShadow: `0 0 30px ${slide.accent}60`,
              }}
            >
              {slide.quote}
            </p>

            <p className='text-[#888899] text-sm mb-10 font-mono'>
              {slide.subtitle}
            </p>

            {/* CTAs */}
            <div className='flex flex-wrap gap-4'>
              <button
                onClick={() => navigate('catalog')}
                className='px-8 py-4 font-bold text-[#0F0F12] bg-[#f0f0f5] rounded-2xl hover:bg-[#dadada] glow-neon transition-all text-sm hover:scale-105'
              >
                Shop All Tees →
              </button>
              <button
                onClick={() => navigate('catalog', { category: 'bollywood' })}
                className='px-8 py-4 font-semibold text-[#F0F0F5] rounded-2xl border border-white/15 hover:border-white/30 hover:bg-white/5 transition-all text-sm'
              >
                Bollywood Drops
              </button>
            </div>

            {/* Stats */}
            <div className='flex gap-8 mt-12'>
              {[
                ['50k+', 'Happy Customers'],
                ['200+', 'Iconic Dialogues'],
                ['4.8★', 'Avg Rating'],
              ].map(([val, label]) => (
                <div key={label}>
                  <p className='font-display text-2xl text-[#f0f0f5]'>{val}</p>
                  <p className='text-xs text-[#bebec2] mt-0.5'>{label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Hero product showcase */}
          <HeroProducts />
        </div>

        {/* Slide indicators */}
        <div className='flex gap-2 mt-12'>
          {heroSlides.map((_, i) => (
            <button
              key={i}
              onClick={() => {
                setHeroIndex(i)
                setFadeIn(true)
              }}
              className='h-1 rounded-full transition-all duration-300'
              style={{
                width: i === heroIndex ? '2rem' : '0.5rem',
                background:
                  i === heroIndex ? '#f0f0f5' : 'rgba(255,255,255,0.2)',
              }}
            />
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className='absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-40'>
        <span className='text-xs text-[#888899] font-mono'>SCROLL</span>
        <div className='w-px h-8 bg-linear-to-b from-[#888899] to-transparent' />
      </div>
    </section>
  )
}

export default HeroSection
