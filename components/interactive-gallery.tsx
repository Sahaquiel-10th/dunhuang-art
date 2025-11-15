'use client'

import { useState } from 'react'

const artworks = [
  {
    id: 1,
    title: '飞天壁画',
    image: '/flying-celestial-maiden-dunhuang-painting.jpg',
    year: '唐代',
    description: '优雅的飞天形象，舞姿翩然'
  },
  {
    id: 2,
    title: '千佛图',
    image: '/thousand-buddhas-dunhuang-mural.jpg',
    year: '宋代',
    description: '密集排列的佛像，庄严肃穆'
  },
  {
    id: 3,
    title: '菩萨像',
    image: '/bodhisattva-dunhuang-sculpture.jpg',
    year: '元代',
    description: '慈悲的菩萨形象，神圣而优美'
  },
  {
    id: 4,
    title: '经变图',
    image: '/sutra-transformation-dunhuang-art.jpg',
    year: '明代',
    description: '佛教故事的艺术表现，绚丽多彩'
  }
]

export default function InteractiveGallery() {
  const [selectedId, setSelectedId] = useState(artworks[0].id)
  const [hoveredId, setHoveredId] = useState<number | null>(null)

  const selected = artworks.find(a => a.id === selectedId)

  return (
    <section id="gallery" className="py-16 md:py-24 px-4">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-5xl font-bold text-center text-foreground mb-4">
          艺术画廊
        </h2>
        <p className="text-center text-muted-foreground mb-12 text-lg">
          点击或悬停查看敦煌的传世之作
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* 主要展示 */}
          <div className="lg:col-span-2 flex flex-col justify-center">
            {selected && (
              <div className="animate-slideInUp">
                <div className="relative rounded-lg overflow-hidden mb-6 bg-gradient-to-br from-primary/20 to-accent/20 p-4">
                  <img
                    src={selected.image || "/placeholder.svg"}
                    alt={selected.title}
                    className="w-full h-auto rounded-lg object-cover shadow-lg"
                  />
                  
                  {/* 装饰角 */}
                  <div className="absolute top-2 left-2 w-8 h-8 border-t-2 border-l-2 border-primary opacity-50"></div>
                  <div className="absolute bottom-2 right-2 w-8 h-8 border-b-2 border-r-2 border-primary opacity-50"></div>
                </div>

                <div className="space-y-2">
                  <h3 className="text-2xl md:text-3xl font-bold text-foreground">{selected.title}</h3>
                  <p className="text-primary font-semibold">{selected.year}</p>
                  <p className="text-muted-foreground text-lg">{selected.description}</p>
                </div>
              </div>
            )}
          </div>

          {/* 缩略图列表 */}
          <div className="flex lg:flex-col gap-3 overflow-x-auto lg:overflow-x-visible">
            {artworks.map((art) => (
              <button
                key={art.id}
                onClick={() => setSelectedId(art.id)}
                onMouseEnter={() => setHoveredId(art.id)}
                onMouseLeave={() => setHoveredId(null)}
                className={`flex-shrink-0 lg:flex-shrink rounded-lg overflow-hidden transition-all duration-300 border-2 ${
                  selectedId === art.id
                    ? 'border-primary scale-100'
                    : 'border-transparent hover:border-primary/50 scale-95 hover:scale-100'
                }`}
              >
                <div className="w-20 h-20 lg:w-full lg:h-24 bg-gradient-to-br from-primary/30 to-accent/30 flex items-center justify-center">
                  <img
                    src={art.image || "/placeholder.svg"}
                    alt={art.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className={`p-2 text-xs font-semibold text-center transition-colors ${
                  selectedId === art.id || hoveredId === art.id
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-muted text-muted-foreground'
                }`}>
                  {art.title}
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
