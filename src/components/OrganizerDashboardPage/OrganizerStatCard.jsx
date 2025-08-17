const StatCard = ({ title, value, unit, icon = null, bgColor = null }) => {
  return (
    <div
      className="relative overflow-hidden p-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 group hover:scale-[1.03] min-h-[140px] flex flex-col justify-center bg-white/80 backdrop-blur-sm"
      style={
        bgColor
          ? { background: `linear-gradient(135deg, ${bgColor}, ${bgColor}dd)` }
          : {}
      }
    >
      <div className="absolute inset-0 bg-gradient-to-br from-amber-500/10 via-amber-600/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-xl" />

      <p className="text-sm sm:text-base font-semibold text-gray-700 mb-3 px-2">
        {title}
      </p>

      <div className="mb-4">
        <p className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900">
          {value}
        </p>
        <span className="text-xs sm:text-sm font-medium text-gray-500 mt-1 block">
          {unit}
        </span>
      </div>

      <div className="absolute bottom-4 right-4 group-hover:scale-110 transition-transform duration-300">
        <div className="w-10 h-10 sm:w-12 sm:h-12 bg-amber-100 rounded-full flex items-center justify-center shadow-sm group-hover:shadow-md transition-all duration-300 border border-amber-200">
          {icon}
        </div>
      </div>
    </div>
  );
};

export default StatCard;
