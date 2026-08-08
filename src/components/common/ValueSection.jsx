import { valueProps } from '../../data/valueProps'

const ValueSection = () => {
  return (
    <section className='py-20 max-w-7xl mx-auto px-6'>
      <div className='grid grid-cols-2 md:grid-cols-4 gap-6'>
        {valueProps.map((prop) => (
          <div
            key={prop.title}
            className='p-6 rounded-2xl text-center group'
            style={{
              background: 'rgba(255,255,255,0.03)',
              border: '1px solid rgba(255,255,255,0.07)',
            }}
          >
            <div className='text-4xl mb-4'>{prop.icon}</div>
            <p className='font-semibold text-sm text-[#F0F0F5] mb-1'>
              {prop.title}
            </p>
            <p className='text-xs text-[#bebec2]'>{prop.desc}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

export default ValueSection
