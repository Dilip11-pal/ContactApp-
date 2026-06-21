import React from "react";
import { Icon } from "./icons";

export default function ContactList({
  contacts,
  activeContactId,
  onSelectContact,
  onFavoriteToggle,
  onEditClick,
  onDeleteClick,
  onAddClick,
  searchQuery,
  setSearchQuery,
  sortBy,
  setSortBy,
  selectedCategory,
  filterFavorites
}) {
  // 1. Filter contacts
  const filteredContacts = contacts.filter((contact) => {
    // Category filter
    if (selectedCategory !== "all" && contact.category !== selectedCategory) {
      return false;
    }

    // Favorites filter
    if (filterFavorites && !contact.favorite) {
      return false;
    }

    // Search query filter
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      const matchFirst = contact.firstName?.toLowerCase().includes(q);
      const matchLast = contact.lastName?.toLowerCase().includes(q);
      const matchPhone = contact.phone?.toLowerCase().includes(q);
      const matchEmail = contact.email?.toLowerCase().includes(q);
      const matchCompany = contact.company?.toLowerCase().includes(q);
      const matchJob = contact.jobTitle?.toLowerCase().includes(q);

      return matchFirst || matchLast || matchPhone || matchEmail || matchCompany || matchJob;
    }

    return true;
  });

  // 2. Sort contacts
  const sortedContacts = [...filteredContacts].sort((a, b) => {
    if (sortBy === "name-asc") {
      const nameA = `${a.firstName} ${a.lastName}`.trim().toLowerCase();
      const nameB = `${b.firstName} ${b.lastName}`.trim().toLowerCase();
      return nameA.localeCompare(nameB);
    } else if (sortBy === "name-desc") {
      const nameA = `${a.firstName} ${a.lastName}`.trim().toLowerCase();
      const nameB = `${b.firstName} ${b.lastName}`.trim().toLowerCase();
      return nameB.localeCompare(nameA);
    } else if (sortBy === "recent") {
      return new Date(b.createdAt) - new Date(a.createdAt);
    }
    return 0;
  });

  // Title calculation
  const getHeaderTitle = () => {
    if (filterFavorites) return "Favorite Contacts";
    if (selectedCategory !== "all") return `${selectedCategory} Group`;
    return "All Contacts";
  };

  return (
    <div className="contacts-list-container">
      <div className="page-header" style={{ marginBottom: "1rem" }}>
        <div className="page-title">
          <h1>{getHeaderTitle()}</h1>
          <p>
            {sortedContacts.length} {sortedContacts.length === 1 ? "contact" : "contacts"}{" "}
            found
          </p>
        </div>
      </div>

      {/* Search & Sort Controls */}
      <div className="search-controls">
        <div className="search-input-wrapper">
          <Icon name="search" size={18} className="search-input-icon" />
          <input
            type="text"
            placeholder="Search by name, phone, email, company..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery("")}
              style={{
                position: "absolute",
                right: "1rem",
                top: "50%",
                transform: "translateY(-50%)",
                background: "none",
                border: "none",
                cursor: "pointer",
                color: "var(--text-muted)"
              }}
            >
              <Icon name="x" size={16} />
            </button>
          )}
        </div>

        <select
          className="sort-select"
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
        >
          <option value="name-asc">Alphabetical (A-Z)</option>
          <option value="name-desc">Alphabetical (Z-A)</option>
          <option value="recent">Recently Added</option>
        </select>
      </div>

      {/* Grid List */}
      <div className="contacts-grid">
        {sortedContacts.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state-icon">
              <Icon name="user" size={32} />
            </div>
            {searchQuery ? (
              <>
                <h3>No search results</h3>
                <p>We couldn't find any contacts matching "{searchQuery}"</p>
                <button className="btn btn-secondary" onClick={() => setSearchQuery("")}>
                  Clear Search
                </button>
              </>
            ) : (
              <>
                <h3>No contacts yet</h3>
                <p>Start organizing your network by adding your first contact.</p>
                <button className="btn btn-primary" onClick={onAddClick}>
                  <Icon name="plus" size={16} />
                  Add Contact
                </button>
              </>
            )}
          </div>
        ) : (
          sortedContacts.map((contact) => {
            const { id, firstName, lastName, phone, email, category, favorite, avatar } = contact;
            const fullName = `${firstName} ${lastName}`.trim();
            const initials = avatar.initials || firstName.charAt(0);
            const isSelected = activeContactId === id;

            return (
              <div
                key={id}
                className={`contact-card glass-panel ${isSelected ? "selected" : ""}`}
                onClick={() => onSelectContact(id)}
              >
                {/* Favorite Star Button */}
                <button
                  className={`card-star-btn ${favorite ? "active" : ""}`}
                  onClick={(e) => {
                    e.stopPropagation();
                    onFavoriteToggle(id);
                  }}
                  title={favorite ? "Remove from favorites" : "Add to favorites"}
                >
                  <Icon name={favorite ? "starFilled" : "star"} size={18} />
                </button>

                {/* Avatar */}
                <div className="card-avatar-wrapper">
                  <div className="avatar-circle card-avatar" style={{ background: avatar.bg }}>
                    {avatar.type === "emoji" ? avatar.emoji : initials}
                  </div>
                </div>

                {/* Name & Title */}
                <h3>{fullName}</h3>
                <p className="contact-card-title">{contact.jobTitle || contact.phone || "No details"}</p>

                {/* Category Tag */}
                <span className={`contact-card-category category-tag ${category.toLowerCase()}`}>
                  {category}
                </span>

                {/* Quick actions at card bottom */}
                <div className="contact-card-actions">
                  {phone ? (
                    <a
                      href={`tel:${phone}`}
                      onClick={(e) => e.stopPropagation()}
                      title={`Call ${fullName}`}
                    >
                      <button>
                        <Icon name="phone" size={16} />
                      </button>
                    </a>
                  ) : (
                    <button style={{ opacity: 0.3, cursor: "not-allowed" }} disabled>
                      <Icon name="phone" size={16} />
                    </button>
                  )}

                  {email ? (
                    <a
                      href={`mailto:${email}`}
                      onClick={(e) => e.stopPropagation()}
                      title={`Email ${fullName}`}
                    >
                      <button>
                        <Icon name="mail" size={16} />
                      </button>
                    </a>
                  ) : (
                    <button style={{ opacity: 0.3, cursor: "not-allowed" }} disabled>
                      <Icon name="mail" size={16} />
                    </button>
                  )}

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onEditClick(contact);
                    }}
                    title="Edit Contact"
                  >
                    <Icon name="edit" size={16} />
                  </button>

                  <button
                    className="delete-btn"
                    onClick={(e) => {
                      e.stopPropagation();
                      onDeleteClick(id);
                    }}
                    title="Delete Contact"
                  >
                    <Icon name="trash" size={16} />
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
