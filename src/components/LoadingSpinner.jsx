const LoadingSpinner = ({ size = "h-8 w-8", color = "purple" }) => {
  return (
    <div className="flex items-center justify-center">
      <div
        className={`animate-spin rounded-full ${size} border-4 border-${color}-200 border-t-${color}-600`}
      ></div>
    </div>
  );
};

export default LoadingSpinner;
