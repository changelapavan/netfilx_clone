import React from "react";

const Header = () => {
  return (
    <div className="absolute p-4 z-10">
      <img
        className="w-44"
        src="https://res.cloudinary.com/plnfd48r/image/upload/v1798287299/logo.svg"
        alt="logo"
        fetchPriority="high"
      />
    </div>
  );
};

export default Header;
