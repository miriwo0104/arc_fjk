const Loading = () => {
  return (
    <div className="fixed inset-0 bg-primary z-50 transition-opacity duration-500 opacity-100 [&.exit]:opacity-0">
      <div className="flex items-center justify-center w-full h-full">
        <span className="block w-[375px] max-w-full max-h-full md:w-[588px]">
          <img src="/loading-logo.webp" width="588" height="730" alt="" />
        </span>
      </div>
    </div>
  );
};

export default Loading;
