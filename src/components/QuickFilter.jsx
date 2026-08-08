import { quickTags } from '../data/products'
import { useFilter } from '../contexts/FilterContext'
import { useNavigate } from 'react-router-dom'

const QuickFilter = () => {
  const navigate = useNavigate()

  const { setActiveTag } = useFilter()

  const handleTagClick = (tag) => {
    setActiveTag(tag)
    navigate('catalog')
  }
  return (
    <section
      className='py-8'
      style={{
        background: 'rgba(255,255,255,0.02)',
        borderTop: '1px solid rgba(255,255,255,0.05)',
        borderBottom: '1px solid rgba(255,255,255,0.05)',
      }}
    >
      <div className='max-w-7xl mx-auto px-6'>
        <div className='flex items-center gap-4 overflow-x-auto'>
          <span className='text-xs font-mono text-[#bebec2] uppercase tracking-widest whitespace-nowrap shrink-0'>
            Filter by
          </span>
          {quickTags.map((tag) => (
            <button
              key={tag}
              onClick={() => handleTagClick(tag)}
              className='whitespace-nowrap px-4 py-2 text-sm rounded-xl border border-white/08 text-[#888899] hover:text-[#ccff00] hover:border-[#ccff00]/30 hover:bg-[#ccff00]/5 transition-all shrink-0'
            >
              {tag}
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}

export default QuickFilter
