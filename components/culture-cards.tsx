'use client'

import { useState } from 'react'

const cultures = [
  {
    id: 1,
    title: '莫高窟',
    description: '世界上现存规模最大、内容最丰富的佛教艺术宝库',
    icon: '🏯',
    color: 'from-primary to-amber-500',
    detail: '莫高窟拥有492个洞窟，保存了超过2000平方米的壁画和1000多尊塑像。这些艺术珍品跨越千年，见证了丝绸之路的兴衰。'
  },
  {
    id: 2,
    title: '飞天壁画',
    description: '凌空飞舞的仙女，象征着信仰与艺术的完美融合',
    icon: '🕊️',
    color: 'from-secondary to-blue-400',
    detail: '敦煌飞天形象独特，展现了东西方文化的交融。她们的优雅舞姿已成为中国传统艺术的文化符号。'
  },
  {
    id: 3,
    title: '丝绸之路',
    description: '连接东西方文明的商业与文化通道',
    icon: '🛤️',
    color: 'from-amber-600 to-orange-500',
    detail: '敦煌作为丝绸之路的重要枢纽，见证了千年的贸易繁荣和文化交流，推动了东西方的相互理解。'
  },
  {
    id: 4,
    title: '传统工艺',
    description: '精妙的石雕、壁画、彩塑技艺代代相传',
    icon: '🎭',
    color: 'from-rose-600 to-pink-500',
    detail: '敦煌匠人的精湛技艺在每件作品中得到展现，传统工艺的创新发展让古老文化焕发新生。'
  }
]

export default function CultureCards() {
  const [activeCard, setActiveCard] = useState<number | null>(null)

  return (
    <section id="culture" className="py-16 md:py-24 px-4 bg-card/50">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-5xl font-bold text-center text-foreground mb-4">
          敦煌文化精髓
        </h2>
        <p className="text-center text-muted-foreground mb-12 text-lg">
          点击卡片探索更多信息
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {cultures.map((culture) => (
            <button
              key={culture.id}
              onClick={() => setActiveCard(activeCard === culture.id ? null : culture.id)}
              className="group relative overflow-hidden rounded-xl p-6 bg-background border border-border hover:border-primary transition-all duration-300 cursor-pointer h-full"
            >
              {/* 背景渐变 */}
              <div className={`absolute inset-0 bg-gradient-to-br ${culture.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`}></div>

              {/* 内容 */}
              <div className="relative z-10">
                <div className="text-4xl mb-3">{culture.icon}</div>
                <h3 className="text-xl font-bold text-foreground mb-2">{culture.title}</h3>
                <p className="text-sm text-muted-foreground mb-4">{culture.description}</p>

                {/* 展开详情 */}
                {activeCard === culture.id && (
                  <div className="mt-4 pt-4 border-t border-border animate-slideInUp">
                    <p className="text-sm text-foreground leading-relaxed">{culture.detail}</p>
                  </div>
                )}

                {/* 指示符 */}
                <div className="text-xs text-primary font-semibold mt-3 opacity-70">
                  {activeCard === culture.id ? '收起' : '了解更多'}
                </div>
              </div>

              {/* 底部横线动画 */}
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-primary via-accent to-primary transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></div>
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
