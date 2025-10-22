import React from "react";
import { NavLink } from "react-router-dom";

const Navbar: React.FC = () => {
  const linkStyle = ({ isActive }: { isActive: boolean }) => ({
    fontWeight: isActive ? "bold" : "normal",
    textDecoration: isActive ? "underline" : "none",
    color: isActive ? "blue" : "black",
    marginRight: "10px",
  });

  return (
    <nav style={{ marginBottom: "20px" }}>
      <NavLink to="/posts" style={linkStyle}>
        Danh sách bài viết
      </NavLink>
      <NavLink to="/posts/create" style={linkStyle}>
        Tạo bài viết
      </NavLink>
    </nav>
  );
};

export default Navbar;
