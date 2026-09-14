
const LoadingAnimation = () => {
  return (
    <div className="fixed inset-0 bg-white/80 backdrop-blur-sm z-50 flex flex-col items-center justify-center">

      <div className="w-12 h-12 border-4 border-gray-200 border-t-blue-600 rounded-full animate-spin"></div>

      <p className="mt-4 text-sm font-medium text-gray-500 animate-pulse tracking-wider">
        Please wait, fetching data...
      </p>
    </div>
  );
};

export default LoadingAnimation;