const PageContainer = ({
  title,
  children,
}) => {
  return (
    <div className="space-y-6">
      {/* PAGE TITLE */}
      <div>
        <h1
          className="
            text-2xl
            font-bold
            text-slate-800
          "
        >
          {title}
        </h1>
      </div>

      {/* CONTENT */}
      <div>{children}</div>
    </div>
  );
};

export default PageContainer;