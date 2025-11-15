'use client'

import { useState } from 'react'

const timeline = [
  {
    period: '前秦时期',
    year: '约公元前4世纪',
    description: '敦煌作为丝绸之路的重要据点开始形成',
    icon: '🏛️'
  },
  {
    period: '十六国时期',
    year: '公元4-5世纪',
    description: '佛教传入，莫高窟开始开凿第一批洞窟',
    icon: '⛩️'
  },
  {
    period: '唐宋时期',
    year: '公元7-10世纪',
    description: '敦煌文化的黄金时代，创作了大量艺术珍品',
    icon: '👑'
  },
  {
    period: '元明清时期',
    year: '公元13-19世纪',
    description: '敦煌文化的传承与发展，持续创新发展',
    icon: '🎨'
  },
  {
    period: '现代',
    year: '公元20-21世纪',
    description: '敦煌学的建立与发展，文化遗产保护与传承',
    icon: '📚'
  }
]

export default function Timeline() {
  const [activeIndex, setActiveIndex] = useState(2)

  return (
    <section id="timeline" className="py-16 md:py-24 px-4 bg-card/30">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl md:text-5xl font-bold text-center text-foreground mb-4">
          历史时间线
        </h2>
        <p className="text-center text-muted-foreground mb-12 text-lg">
          敦煌文化穿越千年的历史足迹
        </p>

        <div className="relative">
          {/* 中央竖线 */}
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-primary via-accent to-primary transform -translate-x-1/2"></div>

          <div className="space-y-6 md:space-y-0">
            {timeline.map((item, index) => (
              <button
                key={index}
                onClick={() => setActiveIndex(index)}
                className="w-full text-left group"
              >
                <div className={`flex flex-col md:flex-row md:gap-8 transition-all duration-300 ${
                  index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}>
                  {/* 左侧内容 */}
                  <div className="md:w-1/2 mb-4 md:mb-0">
                    {index % 2 === 0 && (
                      <div className={`p-4 md:p-6 rounded-lg border transition-all duration-300 cursor-pointer ${
                        activeIndex === index
                          ? 'bg-primary text-primary-foreground border-primary shadow-lg'
                          : 'bg-background border-border hover:border-primary/50'
                      }`}>
                        <div className="flex items-center gap-3 mb-2">
                          <span className="text-2xl">{item.icon}</span>
                          <h3 className="text-lg font-bold">{item.period}</h3>
                        </div>
                        <p className={`text-sm mb-2 ${activeIndex === index ? 'text-primary-foreground' : 'text-muted-foreground'}`}>
                          {item.year}
                        </p>
                        {activeIndex === index && (
                          <p className="text-sm animate-slideInUp">{item.description}</p>
                        )}
                      </div>
                    )}
                  </div>

                  {/* 中间圆点 */}
                  <div className="hidden md:flex justify-center">
                    <div className={`w-4 h-4 rounded-full border-2 transition-all duration-300 ${
                      activeIndex === index
                        ? 'bg-primary border-primary scale-150'
                        : 'bg-background border-primary'
                    }`}></div>
                  </div>

                  {/* 右侧内容 */}
                  <div className="md:w-1/2">
                    {index % 2 !== 0 && (
                      <div className={`p-4 md:p-6 rounded-lg border transition-all duration-300 cursor-pointer ${
                        activeIndex === index
                          ? 'bg-primary text-primary-foreground border-primary shadow-lg'
                          : 'bg-background border-border hover:border-primary/50'
                      }`}>
                        <div className="flex items-center gap-3 mb-2">
                          <span className="text-2xl">{item.icon}</span>
                          <h3 className="text-lg font-bold">{item.period}</h3>
                        </div>
                        <p className={`text-sm mb-2 ${activeIndex === index ? 'text-primary-foreground' : 'text-muted-foreground'}`}>
                          {item.year}
                        </p>
                        {activeIndex === index && (
                          <p className="text-sm animate-slideInUp">{item.description}</p>
                        )}
                      </div>
                    )}
                  </div>
                </div>

                {/* 手机版简化版本 */}
                {index % 2 === 0 && (
                  <div className="md:hidden mt-4 p-4 rounded-lg bg-background border border-border hover:border-primary/50 transition-all">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-xl">{item.icon}</span>
                      <h3 className="font-bold">{item.period}</h3>
                    </div>
                    <p className="text-xs text-muted-foreground mb-1">{item.year}</p>
                    {activeIndex === index && (
                      <p className="text-sm text-foreground animate-slideInUp">{item.description}</p>
                    )}
                  </div>
                )}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
