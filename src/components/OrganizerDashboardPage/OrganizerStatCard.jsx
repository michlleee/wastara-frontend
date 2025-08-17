const OrganizerStatCard = ({
  title,
  value,
  unit,
  icon = null,
  bgColor = null,
}) => {
  return (
    <div
      className="bg-gradient-to-br from-white to-gray-50 p-6 rounded-2xl text-center shadow-lg hover:shadow-2xl transition-all duration-500 border border-gray-200 hover:border-amber-600/30 relative overflow-hidden group hover:scale-[1.03] min-h-[160px] flex flex-col justify-center backdrop-blur-sm"
      style={
        bgColor
          ? { background: `linear-gradient(135deg, ${bgColor}, ${bgColor}dd)` }
          : {}
      }
    >
      <div className="absolute inset-0 bg-gradient-to-br from-amber-600/5 to-amber-700/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl"></div>
      <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-amber-600/10 to-transparent rounded-full -translate-y-10 translate-x-10 group-hover:scale-150 transition-transform duration-700"></div>

      <div className="relative z-10">
        <p className="text-sm sm:text-base font-semibold text-gray-800 mb-4 leading-tight px-2 group-hover:text-amber-600 transition-colors duration-300">
          {title}
        </p>

        <div className="mb-4">
          <p className="text-3xl sm:text-4xl lg:text-5xl font-bold bg-gradient-to-r from-amber-600 to-amber-700 bg-clip-text text-transparent leading-none group-hover:from-amber-700 group-hover:to-amber-800 transition-all duration-300">
            {value}
          </p>
          <span className="text-sm sm:text-base font-medium text-gray-700 mt-2 block group-hover:text-amber-600 transition-colors duration-300">
            {unit}
          </span>
        </div>
      </div>

      <div className="absolute bottom-4 right-4 group-hover:scale-125 group-hover:rotate-12 transition-transform duration-500">
        <div className="w-12 h-12 sm:w-14 sm:h-14 bg-gradient-to-br from-amber-600 to-amber-700 rounded-full flex items-center justify-center shadow-lg group-hover:shadow-xl transition-all duration-500 border-2 border-amber-500/30 group-hover:border-amber-400/50">
          <div className="text-white scale-110">{icon}</div>
        </div>
      </div>

      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-amber-600/5 to-transparent -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out"></div>
    </div>
  );
};
export default OrganizerStatCard;
