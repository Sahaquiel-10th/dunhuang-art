'use client'

import { useState, useEffect } from 'react'

export default function HeroSection() {
  const [scrollY, setScrollY] = useState(0)

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <section className="pt-20 pb-12 md:pt-32 md:pb-20 px-4 relative overflow-hidden">
      {/* 背景装饰 */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <div className="absolute top-10 right-5 w-40 h-40 rounded-full border-2 border-primary"></div>
        <div className="absolute bottom-20 left-5 w-32 h-32 rounded-full border border-secondary"></div>
      </div>

      <div className="max-w-4xl mx-auto text-center relative z-10">
        {/* 敦字装饰 */}
        <div 
          className="animate-glow mb-6"
          style={{
            transform: `translateY(${scrollY * 0.3}px)`
          }}
        >
          <span className="text-6xl md:text-8xl text-primary font-bold opacity-20">敦</span>
        </div>

        <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-4 animate-slideInUp">
          敦煌文化
        </h1>
        
        <p className="text-lg md:text-2xl text-muted-foreground mb-6 animate-slideInUp" style={{ animationDelay: '0.2s' }}>
          丝绸之路上的璀璨明珠
        </p>
        
        <p className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto mb-8 animate-slideInUp leading-relaxed" style={{ animationDelay: '0.4s' }}>
          莫高窟飞天、精妙的石窟艺术、悠久的历史文化。敦煌，一个让时光驻足的地方，用千年的故事诉说文明的光辉。
        </p>

        {/* 飞天装饰动画 */}
        <div className="flex justify-center gap-8 flex-wrap">
          <div className="animate-float">
            <div className="text-5xl">✨</div>
          </div>
          <div className="animate-float" style={{ animationDelay: '0.5s' }}>
            <div className="text-5xl">🎨</div>
          </div>
          <div className="animate-float" style={{ animationDelay: '1s' }}>
            <div className="text-5xl">🏯</div>
          </div>
        </div>
      </div>
    </section>
  )
}
