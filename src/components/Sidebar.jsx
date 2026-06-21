import React from "react";
import { Icon } from "./icons";
import { CATEGORIES } from "../utils/mockData";

export default function Sidebar({
  currentView,
  setCurrentView,
  selectedCategory,
  setSelectedCategory,
  filterFavorites,
  setFilterFavorites,
  contacts,
  theme,
  setTheme,
  mobileOpen,
  setMobileOpen,
  onAddClick
}) {
  // Counts
  const totalCount = contacts.length;
  const favoritesCount = contacts.filter((c) => c.favorite).length;

  const getCategoryCount = (cat) => {
    return contacts.filter((c) => c.category === cat).length;
  };

  const handleNav = (view, favOnly = false, category = "all") => {
    setCurrentView(view);
    setFilterFavorites(favOnly);
    setSelectedCategory(category);
    setMobileOpen(false); // Close mobile drawer
  };

  const toggleTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light";
    setTheme(newTheme);
  };

  return (
    <>
      {/* Mobile Drawer Backdrop */}
      {mobileOpen && (
        <div
          className="modal-overlay"
          style={{ zIndex: 9 }}
          onClick={() => setMobileOpen(false)}
        />
      )}

      <aside className={`sidebar glass-panel ${mobileOpen ? "mobile-open" : ""}`}>
        <div className="sidebar-logo">
          <div className="sidebar-logo-icon">
            <Icon name="user" size={20} />
          </div>
          <span>Contactify</span>
        </div>

        <button
          className="btn btn-primary"
          style={{ marginBottom: "2rem", width: "100%" }}
          onClick={() => {
            onAddClick();
            setMobileOpen(false);
          }}
        >
          <Icon name="plus" size={16} />
          Add Contact
        </button>

        <div className="sidebar-section">
          <h3 className="sidebar-section-title">Menu</h3>
          <ul className="sidebar-menu">
            <li
              className={`sidebar-item ${currentView === "dashboard" ? "active" : ""}`}
              onClick={() => handleNav("dashboard")}
            >
              <div className="sidebar-item-link">
                <Icon name="pieChart" size={18} />
                <span>Dashboard</span>
              </div>
            </li>

            <li
              className={`sidebar-item ${
                currentView === "contacts" && !filterFavorites && selectedCategory === "all"
                  ? "active"
                  : ""
              }`}
              onClick={() => handleNav("contacts")}
            >
              <div className="sidebar-item-link">
                <Icon name="user" size={18} />
                <span>All Contacts</span>
              </div>
              <span className="sidebar-badge">{totalCount}</span>
            </li>

            <li
              className={`sidebar-item ${
                currentView === "contacts" && filterFavorites ? "active" : ""
              }`}
              onClick={() => handleNav("contacts", true)}
            >
              <div className="sidebar-item-link">
                <Icon name="star" size={18} />
                <span>Favorites</span>
              </div>
              <span className="sidebar-badge">{favoritesCount}</span>
            </li>
          </ul>
        </div>

        <div className="sidebar-section">
          <h3 className="sidebar-section-title">Categories</h3>
          <ul className="sidebar-menu">
            {CATEGORIES.map((cat) => {
              const count = getCategoryCount(cat);
              const isActive =
                currentView === "contacts" && !filterFavorites && selectedCategory === cat;

              return (
                <li
                  key={cat}
                  className={`sidebar-item ${isActive ? "active" : ""}`}
                  onClick={() => handleNav("contacts", false, cat)}
                >
                  <div className="sidebar-item-link">
                    <span className={`category-dot ${cat.toLowerCase()}`} />
                    <span>{cat}</span>
                  </div>
                  <span className="sidebar-badge">{count}</span>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="sidebar-footer">
          <button className="theme-toggle-btn" onClick={toggleTheme}>
            {theme === "light" ? (
              <>
                <Icon name="moon" size={18} />
                <span>Dark Mode</span>
              </>
            ) : (
              <>
                <Icon name="sun" size={18} />
                <span>Light Mode</span>
              </>
            )}
          </button>
          <div
            style={{
              fontSize: "0.75rem",
              color: "var(--text-muted)",
              textAlign: "center",
              fontWeight: 500
            }}
          >
            v1.0.0 &copy; 2026
          </div>
        </div>
      </aside>
    </>
  );
}
