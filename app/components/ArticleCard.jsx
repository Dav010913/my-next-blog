export default function ArticleCard({ title, excerpt, date, tags }) {
  return (
    <article className="
      bg-white 
      rounded-xl 
      shadow-md 
      overflow-hidden
      hover:shadow-2xl
      transition-all
      duration-300
      hover:-translate-y-1
    ">
      {/* 文章封面（占位） */}
      <div className="h-48 bg-gradient-to-r from-blue-400 to-purple-500">
      </div>
      
      {/* 文章内容 */}
      <div className="p-6">
        {/* 标签 */}
        <div className="flex gap-2 mb-3">
          {tags && tags.map((tag, index) => (
            <span 
              key={index}
              className="
                text-xs 
                bg-blue-100 
                text-blue-600 
                px-3 
                py-1 
                rounded-full
              "
            >
              {tag}
            </span>
          ))}
        </div>
        
        {/* 标题 */}
        <h2 className="
          text-2xl 
          font-bold 
          mb-2 
          text-gray-800
          hover:text-blue-600
          cursor-pointer
        ">
          {title}
        </h2>
        
        {/* 摘要 */}
        <p className="text-gray-600 mb-4 line-clamp-3">
          {excerpt}
        </p>
        
        {/* 日期和阅读更多 */}
        <div className="flex justify-between items-center">
          <span className="text-sm text-gray-500">{date}</span>
          <button className="
            text-blue-600 
            hover:text-blue-800
            font-medium
            flex
            items-center
            gap-1
          ">
            阅读更多 
            <span>→</span>
          </button>
        </div>
      </div>
    </article>
  );
}