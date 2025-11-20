export default function Footer() {
  return (
    <footer className="
      bg-gray-800 
      text-white 
      py-8 
      mt-16
    ">
      <div className="
        max-w-6xl 
        mx-auto 
        px-4
      ">
        <div className="
          grid 
          grid-cols-1 
          md:grid-cols-3 
          gap-8
        ">
          {/* 关于 */}
          <div>
            <h3 className="text-xl font-bold mb-4">关于博客</h3>
            <p className="text-gray-400">
              这是我的个人博客，记录学习和生活。
            </p>
          </div>
          
          {/* 快速链接 */}
          <div>
            <h3 className="text-xl font-bold mb-4">快速链接</h3>
            <ul className="space-y-2">
              <li>
                <a href="#" className="
                  text-gray-400 
                  hover:text-white
                  transition-colors
                ">
                  首页
                </a>
              </li>
              <li>
                <a href="#" className="
                  text-gray-400 
                  hover:text-white
                  transition-colors
                ">
                  文章归档
                </a>
              </li>
              <li>
                <a href="#" className="
                  text-gray-400 
                  hover:text-white
                  transition-colors
                ">
                  RSS订阅
                </a>
              </li>
            </ul>
          </div>
          
          {/* 社交媒体 */}
          <div>
            <h3 className="text-xl font-bold mb-4">关注我</h3>
            <div className="flex gap-4">
              <a href="#" className="
                w-10 
                h-10 
                bg-gray-700 
                rounded-full 
                flex 
                items-center 
                justify-center
                hover:bg-blue-600
                transition-colors
              ">
                G
              </a>
              <a href="#" className="
                w-10 
                h-10 
                bg-gray-700 
                rounded-full 
                flex 
                items-center 
                justify-center
                hover:bg-blue-600
                transition-colors
              ">
                T
              </a>
            </div>
          </div>
        </div>
        
        {/* 版权信息 */}
        <div className="
          border-t 
          border-gray-700 
          mt-8 
          pt-8 
          text-center
          text-gray-400
        ">
          © 2025 我的博客. 保留所有权利.
        </div>
      </div>
    </footer>
  );
}