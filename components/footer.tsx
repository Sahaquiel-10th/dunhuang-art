'use client'

export default function Footer() {
  return (
    <footer className="bg-secondary text-secondary-foreground py-12 md:py-16 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* 关于 */}
          <div>
            <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
              <span className="text-2xl">🏯</span>
              敦煌文化
            </h3>
            <p className="text-sm opacity-80">
              探索丝绸之路的璀璨文明，感受千年敦煌的艺术魅力。
            </p>
          </div>

          {/* 快速链接 */}
          <div>
            <h4 className="font-bold mb-4">快速导航</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#culture" className="opacity-80 hover:opacity-100 transition-opacity">文化精髓</a></li>
              <li><a href="#gallery" className="opacity-80 hover:opacity-100 transition-opacity">艺术画廊</a></li>
              <li><a href="#timeline" className="opacity-80 hover:opacity-100 transition-opacity">历史时间线</a></li>
            </ul>
          </div>

          {/* 联系方式 */}
          <div>
            <h4 className="font-bold mb-4">联系我们</h4>
            <p className="text-sm opacity-80 mb-2">邮箱：info@dunhuang.com</p>
            <p className="text-sm opacity-80">地址：敦煌莫高窟</p>
          </div>
        </div>

        {/* 分割线 */}
        <div className="border-t border-secondary-foreground/20 pt-8">
          <p className="text-center text-sm opacity-70">
            © 2025 敦煌文化网站。保护和传承敦煌文化遗产。
          </p>
        </div>
      </div>
    </footer>
  )
}
