import Navbar from './components/Navbar';
import ArticleCard from './components/ArticleCard';
import Footer from './components/Footer';

export default function Home() {
  // 模拟文章数据
  const articles = [
    {
      title: "我的第一篇博客",
      excerpt: "今天开始学习编程，很兴奋！这是我30天学习计划的第14天，已经学会了Tailwind CSS。",
      date: "2025-11-05",
      tags: ["学习", "编程"]
    },
    {
      title: "Tailwind CSS使用心得",
      excerpt: "Tailwind CSS真的很方便，不用写CSS文件，直接用类名就能写样式。响应式设计也很简单。",
      date: "2025-11-04",
      tags: ["技术", "前端"]
    },
    {
      title: "30天学习计划进度",
      excerpt: "已经完成了一半的课程，从零基础到现在能做出好看的页面，很有成就感！",
      date: "2025-11-03",
      tags: ["总结", "学习"]
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* 导航栏 */}
      <Navbar />
      
      {/* 主要内容 */}
      <main className="max-w-6xl mx-auto px-4 py-12">
        {/* 标题区域 */}
        <div className="text-center mb-12">
          <h1 className="
            text-4xl 
            md:text-5xl 
            font-bold 
            text-gray-800 
            mb-4
          ">
            欢迎来到我的博客
          </h1>
          <p className="text-xl text-gray-600">
            记录学习与成长的点点滴滴
          </p>
        </div>
        
        {/* 文章列表 */}
        <div className="
          grid 
          grid-cols-1 
          md:grid-cols-2 
          lg:grid-cols-3 
          gap-6
        ">
          {articles.map((article, index) => (
            <ArticleCard 
              key={index}
              title={article.title}
              excerpt={article.excerpt}
              date={article.date}
              tags={article.tags}
            />
          ))}
        </div>
      </main>
      
      {/* 页脚 */}
      <Footer />
    </div>
  );
}