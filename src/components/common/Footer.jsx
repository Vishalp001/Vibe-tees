const Footer = () => {
  return (
    <footer
      className='py-12 mt-8'
      style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}
    >
      <div className='max-w-7xl mx-auto px-6'>
        <div className='grid grid-cols-2 md:grid-cols-4 gap-8 mb-12'>
          <div>
            <p className='font-display text-xl text-[#ccff00] mb-4 tracking-wider'>
              CULT THREADS
            </p>
            <p className='text-xs text-[#555566] leading-relaxed'>
              Wear the dialogue. Own the culture. Built for those who live by
              iconic words.
            </p>
          </div>
          {[
            {
              title: 'Shop',
              links: [
                'Bollywood Tees',
                'Hollywood Tees',
                'Web Series',
                'Trending Drops',
                'New Arrivals',
              ],
            },
            {
              title: 'Help',
              links: [
                'Size Guide',
                'Shipping Info',
                'Returns',
                'Track Order',
                'Contact Us',
              ],
            },
            {
              title: 'Company',
              links: ['About Us', 'Blog', 'Careers', 'Press Kit', 'Instagram'],
            },
          ].map((col) => (
            <div key={col.title}>
              <p className='font-mono text-xs text-[#888899] uppercase tracking-widest mb-4'>
                {col.title}
              </p>
              <ul className='space-y-2'>
                {col.links.map((link) => (
                  <li key={link}>
                    <button className='text-sm text-[#555566] hover:text-[#F0F0F5] transition-colors'>
                      {link}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div
          className='flex flex-col md:flex-row items-center justify-between gap-4 pt-8'
          style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}
        >
          <p className='text-xs text-[#444455]'>
            © 2024 Cult Threads. All rights reserved.
          </p>
          <p className='text-xs text-[#444455] font-mono'>
            Crafted with ❤️ for dialogue lovers
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
