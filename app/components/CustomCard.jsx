export default function CustomCard() {
  return (
    <div className="bg-blog-light p-6 rounded-lg">
      <h3 className="text-blog-primary text-2xl font-bold mb-4">
        自定义颜色标题
      </h3>
      <p className="text-blog-dark mb-4">
        这里使用了我们自定义的颜色。
      </p>
      <button className="
        bg-blog-secondary 
        text-white 
        px-6 
        py-2 
        rounded-full
        hover:bg-blog-accent
        transition-colors
      ">
        自定义按钮
      </button>
    </div>
  );
}