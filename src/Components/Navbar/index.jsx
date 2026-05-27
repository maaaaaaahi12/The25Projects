import { useState } from "react";
import { NavLink } from "react-router-dom";
import { Search, Menu, X } from "lucide-react";

export function Navbar({ search, setSearch }) {
  const [openMenu, setOpenMenu] = useState(false);

  return (
    <header
      style={{
        width: "100%",
        position: "sticky",
        top: "0",
        zIndex: "50",
        background: "rgba(255,255,255,0.95)",
        borderBottom: "1px solid #e5e7eb",
        boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
        backdropFilter: "blur(10px)",
      }}
    >
      <div
        style={{
          maxWidth: "1300px",
          margin: "0 auto",
          padding: "16px 20px",
        }}
      >
        {/* Top Navbar */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "20px",
            flexWrap: "wrap",
          }}
        >
          {/* Logo */}
          <NavLink
            to="/"
            style={{
              textDecoration: "none",
              fontSize: "30px",
              fontWeight: "800",
              letterSpacing: "-1px",
              whiteSpace: "nowrap",
              courser: "pointer"
            }}
          >
            <span style={{ color: "#f97316" }}>Food</span>
            <span style={{ color: "#111827" }}>Recipe</span>
          </NavLink>

          {/* Search */}
          <div
            style={{
              flex: "1",
              minWidth: "250px",
              maxWidth: "600px",
              position: "relative",
            }}
          >
            <Search
              size={20}
              style={{
                position: "absolute",
                left: "18px",
                top: "50%",
                transform: "translateY(-50%)",
                color: "#9ca3af",
              }}
            />

            <input
              type="text"
              placeholder="Search delicious recipes..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              style={{
                width: "100%",
                padding: "14px 20px 14px 50px",
                borderRadius: "40px",
                border: "1px solid #e5e7eb",
                outline: "none",
                background: "#f3f4f6",
                fontSize: "15px",
                color: "#374151",
              }}
            />
          </div>

          {/* Desktop Nav */}
          <nav
            className="desktop-nav"
            style={{
              display: "flex",
              alignItems: "center",
              gap: "16px",
            }}
          >
            <NavLink
              to="/"
              style={({ isActive }) => ({
                textDecoration: "none",
                background: isActive ? "#f97316" : "#111827",
                color: "white",
                padding: "10px 18px",
                borderRadius: "12px",
                fontWeight: "500",
                fontSize: "15px",
              })}
            >
              Home
            </NavLink>

            <NavLink
              to="/favourites"
              style={({ isActive }) => ({
                textDecoration: "none",
                background: isActive ? "#f97316" : "#111827",
                color: "white",
                padding: "10px 18px",
                borderRadius: "12px",
                fontWeight: "500",
                fontSize: "15px",
              })}
            >
              Favourites
            </NavLink>
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setOpenMenu(!openMenu)}
            style={{
              border: "none",
              background: "transparent",
              cursor: "pointer",
              display: "none",
            }}
            className="menu-btn"
          >
            {openMenu ? <X size={30} /> : <Menu size={30} color="black" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {openMenu && (
          <div
            style={{
              marginTop: "20px",
              display: "flex",
              flexDirection: "column",
              gap: "14px",
            }}
            className="mobile-menu"
          >
            <NavLink
              to="/"
              onClick={() => setOpenMenu(false)}
              style={({ isActive }) => ({
                textDecoration: "none",
                background: isActive ? "#f97316" : "#111827",
                color: "white",
                padding: "14px",
                borderRadius: "12px",
                fontWeight: "500",
                textAlign: "center",
              })}
            >
              Home
            </NavLink>

            <NavLink
              to="/favourites"
              onClick={() => setOpenMenu(false)}
              style={({ isActive }) => ({
                textDecoration: "none",
                background: isActive ? "#f97316" : "#111827",
                color: "white",
                padding: "14px",
                borderRadius: "12px",
                fontWeight: "500",
                textAlign: "center",
              })}
            >
              Favourites
            </NavLink>
          </div>
        )}

        {/* Responsive CSS */}
        <style>
          {`
            @media (max-width: 768px) {
              .desktop-nav {
                display: none !important;
              }

              .menu-btn {
                display: block !important;
              }
            }

            @media (min-width: 769px) {
              .mobile-menu {
                display: none !important;
              }
            }
          `}
        </style>
      </div>
    </header>
  );
}
