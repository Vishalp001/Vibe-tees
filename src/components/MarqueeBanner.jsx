const MarqueeBanner = () => {
  return (
    <div className='overflow-hidden py-4' style={{ background: '#ccff00' }}>
      <div className='flex whitespace-nowrap animate-marquee'>
        {[...Array(2)].map((_, i) => (
          <span key={i} className='flex items-center gap-4 pr-4'>
            {[
              'BOLLYWOOD DROPS',
              '★',
              'HOLLYWOOD CLASSICS',
              '★',
              'OTT EXCLUSIVES',
              '★',
              'FREE SHIPPING ABOVE ₹999',
              '★',
              '100% PREMIUM COTTON',
              '★',
              'HD PRINTS',
              '★',
              '15-DAY RETURNS',
              '★',
            ].map((t, j) => (
              <span
                key={j}
                className='font-display text-sm text-[#0F0F12] tracking-widest'
              >
                {t}
              </span>
            ))}
          </span>
        ))}
      </div>
    </div>
  )
}

export default MarqueeBanner
