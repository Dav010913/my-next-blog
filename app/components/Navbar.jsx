export default function Navbar() {
  return (
    <nav className="
      bg-white 
      shadow-md 
      sticky 
      top-0 
      z-50
    ">
      <div className="
        max-w-6xl 
        mx-auto 
        px-4 
        py-4
      ">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <div className="
            text-2xl 
            font-bold 
            text-blue-600
            cursor-pointer
          ">
            我的博客
          </div>
          
          {/* 导航链接 */}
          <div className="
            hidden 
            md:flex 
            gap-6
          ">
            <a href="#" className="
              text-gray-700 
              hover:text-blue-600
              transition-colors
            ">
              首页
            </a>
            <a href="#" className="
              text-gray-700 
              hover:text-blue-600
              transition-colors
            ">
              文章
            </a>
            <a href="#" className="
              text-gray-700 
              hover:text-blue-600
              transition-colors
            ">
              标签
            </a>
            <a href="#" className="
              text-gray-700 
              hover:text-blue-600
              transition-colors
            ">
              关于
            </a>
          </div>
          
          {/* 移动端菜单按钮 */}
          <button className="
            md:hidden 
            text-gray-700
          ">
            ☰
          </button>
        </div>
      </div>
    </nav>
  );
}