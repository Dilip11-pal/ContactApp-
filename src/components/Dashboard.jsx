import React from "react";
import { Icon } from "./icons";
import { CATEGORIES } from "../utils/mockData";

export default function Dashboard({
  contacts,
  setCurrentView,
  setSelectedCategory,
  setFilterFavorites,
  onViewContact,
  onAddClick,
  onExport,
  onImportClick
}) {
  const totalContacts = contacts.length;
  const favoritesCount = contacts.filter((c) => c.favorite).length;
  const workCount = contacts.filter((c) => c.category === "Work").length;
  const familyCount = contacts.filter((c) => c.category === "Family").length;

  // Recently added contacts (sorted by createdAt, take top 4)
  const recentContacts = [...contacts]
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, 4);

  const getPercentage = (count) => {
    if (totalContacts === 0) return 0;
    return Math.round((count / totalContacts) * 100);
  };

  const handleStatCardClick = (type, value) => {
    setCurrentView("contacts");
    if (type === "favorites") {
      setFilterFavorites(true);
      setSelectedCategory("all");
    } else if (type === "category") {
      setFilterFavorites(false);
      setSelectedCategory(value);
    } else {
      setFilterFavorites(false);
      setSelectedCategory("all");
    }
  };

  return (
    <div className="dashboard-container">
      <div className="page-header">
        <div className="page-title">
          <h1>Dashboard</h1>
          <p>Welcome! Here is an overview of your contacts directory.</p>
        </div>
        <div style={{ display: "flex", gap: "0.75rem" }}>
          <button className="btn btn-secondary" onClick={onExport} title="Export database to JSON file">
            <Icon name="download" size={16} />
            <span>Export</span>
          </button>
          <button className="btn btn-secondary" onClick={onImportClick} title="Import database from JSON file">
            <Icon name="upload" size={16} />
            <span>Import</span>
          </button>
        </div>
      </div>

      {/* Grid Stats Cards */}
      <div className="dashboard-grid">
        <div
          className="stats-card glass-panel cursor-pointer"
          onClick={() => handleStatCardClick("all")}
          style={{ cursor: "pointer" }}
        >
          <div className="stats-icon-wrapper primary">
            <Icon name="user" size={24} />
          </div>
          <div className="stats-info">
            <h3>Total Contacts</h3>
            <p>{totalContacts}</p>
          </div>
        </div>

        <div
          className="stats-card glass-panel"
          onClick={() => handleStatCardClick("favorites")}
          style={{ cursor: "pointer" }}
        >
          <div className="stats-icon-wrapper warning">
            <Icon name="starFilled" size={24} style={{ color: "var(--accent-warning)" }} />
          </div>
          <div className="stats-info">
            <h3>Favorites</h3>
            <p>{favoritesCount}</p>
          </div>
        </div>

        <div
          className="stats-card glass-panel"
          onClick={() => handleStatCardClick("category", "Work")}
          style={{ cursor: "pointer" }}
        >
          <div className="stats-icon-wrapper success">
            <Icon name="briefcase" size={24} />
          </div>
          <div className="stats-info">
            <h3>Work Group</h3>
            <p>{workCount}</p>
          </div>
        </div>

        <div
          className="stats-card glass-panel"
          onClick={() => handleStatCardClick("category", "Family")}
          style={{ cursor: "pointer" }}
        >
          <div className="stats-icon-wrapper danger">
            <Icon name="heart" size={24} style={{ fill: "var(--accent-danger)", stroke: "none" }} />
          </div>
          <div className="stats-info">
            <h3>Family Group</h3>
            <p>{familyCount}</p>
          </div>
        </div>
      </div>

      {/* Details Row: Categories breakdown and Recent contacts */}
      <div className="dashboard-details-grid">
        {/* Category Breakdown Panel */}
        <div className="dashboard-panel glass-panel">
          <div className="dashboard-panel-header">
            <h2>Categories Breakdown</h2>
            <Icon name="pieChart" size={20} className="text-muted" />
          </div>

          <div className="categories-list">
            {CATEGORIES.map((cat) => {
              const count = contacts.filter((c) => c.category === cat).length;
              const percent = getPercentage(count);
              const lowerCat = cat.toLowerCase();

              return (
                <div
                  key={cat}
                  className="category-bar-item"
                  onClick={() => handleStatCardClick("category", cat)}
                  style={{ cursor: "pointer" }}
                >
                  <div className="category-bar-info">
                    <span className="category-bar-label">
                      <span className={`category-dot ${lowerCat}`} />
                      {cat}
                    </span>
                    <span>
                      {count} ({percent}%)
                    </span>
                  </div>
                  <div className="category-bar-track">
                    <div
                      className={`category-bar-fill ${lowerCat}`}
                      style={{ width: `${percent}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Recently Added Panel */}
        <div className="dashboard-panel glass-panel">
          <div className="dashboard-panel-header">
            <h2>Recently Added</h2>
            <Icon name="calendar" size={20} className="text-muted" />
          </div>

          <div className="recent-list">
            {recentContacts.length === 0 ? (
              <div
                style={{
                  textAlign: "center",
                  padding: "2rem",
                  color: "var(--text-muted)",
                  fontSize: "0.95rem"
                }}
              >
                No contacts available yet.
              </div>
            ) : (
              recentContacts.map((contact) => {
                const initials = contact.avatar.initials || "C";
                const bg = contact.avatar.bg;
                const dateStr = new Date(contact.createdAt).toLocaleDateString("en-US", {
                  month: "short",
                  day: "numeric",
                  year: "numeric"
                });

                return (
                  <div key={contact.id} className="recent-item">
                    <div className="contact-avatar-meta">
                      <div className="avatar-circle" style={{ background: bg }}>
                        {contact.avatar.type === "emoji" ? contact.avatar.emoji : initials}
                      </div>
                      <div className="recent-details">
                        <h4>
                          {contact.firstName} {contact.lastName}
                        </h4>
                        <p>{contact.phone || contact.email || "No details"}</p>
                      </div>
                    </div>
                    <button
                      className="btn btn-secondary btn-icon"
                      onClick={() => onViewContact(contact.id)}
                      title="View Details"
                    >
                      <Icon name="eye" size={16} />
                    </button>
                  </div>
                );
              })
            )}
          </div>

          {totalContacts > 0 && (
            <button
              className="btn btn-secondary"
              style={{ marginTop: "auto", width: "100%", fontWeight: 600 }}
              onClick={() => {
                setCurrentView("contacts");
                setFilterFavorites(false);
                setSelectedCategory("all");
              }}
            >
              View All Contacts
              <Icon name="chevronRight" size={16} />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
