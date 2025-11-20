export default function ResponsiveCard() {
  return (
    <div className="
      w-full 
      sm:w-1/2 
      lg:w-1/3 
      p-4
    ">
      <div className="
        bg-white 
        rounded-lg 
        shadow-md 
        p-4
        sm:p-6
        hover:shadow-xl
        transition-shadow
      ">
        <h3 className="
          text-lg 
          sm:text-xl 
          lg:text-2xl 
          font-bold 
          mb-2
        ">
          响应式标题
        </h3>
        <p className="
          text-sm 
          sm:text-base 
          text-gray-600
        ">
          这段文字在不同屏幕上大小不同。试着缩放浏览器窗口看看效果！
        </p>
      </div>
    </div>
  );
}