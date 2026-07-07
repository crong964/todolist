import React from "react";

const Index = ({
  children,
  name,
  error,
  mess,
  title,
}: {
  children: React.ReactNode;
  name: string;
  error: boolean;
  mess: string;
  title: string;
}) => {
  return (
    <label htmlFor={name} className="w-full pb-3.5 relative">
      <p>{title}</p>
      {children}
      {error && (
        <div className="text-destructive absolute bottom-0 left-0 text-[12px] leading-[13px]">
          {mess}
        </div>
      )}
    </label>
  );
};

export default Index;
