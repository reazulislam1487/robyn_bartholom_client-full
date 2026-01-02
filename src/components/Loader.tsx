const Loader = () => {
  return (
    <div className="flex justify-center items-center min-h-52 py-16">
      {/* This ensures perfect centering + consistent spacing */}
      <div className="flex space-x-3">
        {[0, 1, 2, 3, 4].map((i) => (
          <div
            key={i}
            className="w-2 h-2 bg-linear-to-t from-indigo-500 to-blue-600 rounded-full animate-ping"
            style={{ animationDelay: `${i * 0.15}s` }}
          />
        ))}
      </div>
    </div>
  );
};

export default Loader;