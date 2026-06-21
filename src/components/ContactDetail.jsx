import React, { useState } from "react";
import { Icon } from "./icons";

export default function ContactDetail({
  contact,
  onClose,
  onFavoriteToggle,
  onEditClick,
  onDeleteClick,
  addToast
}) {
  const [copyingPhone, setCopyingPhone] = useState(false);
  const [copyingEmail, setCopyingEmail] = useState(false);

  if (!contact) {
    return (
      <div
        className="detail-panel glass-panel"
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "var(--text-muted)",
          padding: "2rem",
          textAlign: "center"
        }}
      >
        <div>
          <div
            className="empty-state-icon"
            style={{ margin: "0 auto 1rem", width: "48px", height: "48px" }}
          >
            <Icon name="user" size={20} />
          </div>
          <h3>No Contact Selected</h3>
          <p style={{ fontSize: "0.85rem", marginTop: "0.5rem" }}>
            Select a contact from the list to view their full details.
          </p>
        </div>
      </div>
    );
  }

  const {
    id,
    firstName,
    lastName,
    phone,
    email,
    company,
    jobTitle,
    category,
    birthday,
    notes,
    favorite,
    avatar,
    createdAt
  } = contact;

  const fullName = `${firstName} ${lastName}`.trim();
  const initials = avatar.initials || firstName.charAt(0);

  // Copy helpers
  const handleCopy = async (text, type) => {
    try {
      await navigator.clipboard.writeText(text);
      if (type === "phone") {
        setCopyingPhone(true);
        setTimeout(() => setCopyingPhone(false), 1500);
      } else {
        setCopyingEmail(true);
        setTimeout(() => setCopyingEmail(false), 1500);
      }
      addToast(`${type === "phone" ? "Phone number" : "Email"} copied to clipboard!`, "success");
    } catch (err) {
      addToast("Failed to copy text", "danger");
    }
  };

  // Birthday Countdown calculator
  const getBirthdayCountdown = (bdayStr) => {
    if (!bdayStr) return null;

    try {
      const today = new Date();
      today.setHours(0, 0, 0, 0);

      const bdayParts = bdayStr.split("-");
      // Format should be YYYY-MM-DD
      if (bdayParts.length !== 3) return null;

      const birthMonth = parseInt(bdayParts[1]) - 1; // 0-indexed
      const birthDay = parseInt(bdayParts[2]);

      const nextBday = new Date(today.getFullYear(), birthMonth, birthDay);
      if (nextBday < today) {
        nextBday.setFullYear(today.getFullYear() + 1);
      }

      const diffTime = nextBday - today;
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

      if (diffDays === 0 || (today.getMonth() === birthMonth && today.getDate() === birthDay)) {
        return { text: "Birthday is today! 🎂", class: "active" };
      } else if (diffDays === 1) {
        return { text: "Birthday is tomorrow! 🎉", class: "upcoming" };
      } else {
        return { text: `${diffDays} days until birthday 📅`, class: "" };
      }
    } catch (e) {
      return null;
    }
  };

  const birthdayMeta = getBirthdayCountdown(birthday);

  // Formatting date added
  const createdDateFormatted = new Date(createdAt).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric"
  });

  return (
    <div className="detail-panel glass-panel active">
      {/* Banner Cover with background gradient */}
      <div className="detail-header" style={{ background: avatar.bg }}>
        <button className="detail-close-btn" onClick={onClose} title="Close Detail Panel">
          <Icon name="x" size={16} />
        </button>

        <button
          className={`detail-fav-btn ${favorite ? "active" : ""}`}
          onClick={() => onFavoriteToggle(id)}
          title={favorite ? "Remove from Favorites" : "Add to Favorites"}
        >
          <Icon name={favorite ? "starFilled" : "star"} size={18} />
        </button>

        <div className="detail-avatar-wrapper">
          <div className="avatar-circle detail-avatar" style={{ background: avatar.bg }}>
            {avatar.type === "emoji" ? avatar.emoji : initials}
          </div>
        </div>
      </div>

      <div className="detail-body">
        {/* Name and Job Title */}
        <div className="detail-name-section">
          <h2>{fullName}</h2>
          {jobTitle && <p className="job">{jobTitle}</p>}
          {company && <p className="company">{company}</p>}
        </div>

        {/* Quick Actions Links */}
        <div className="detail-quick-actions">
          {phone && (
            <a href={`tel:${phone}`} className="detail-action-link" title={`Call ${fullName}`}>
              <Icon name="phone" size={18} />
            </a>
          )}
          {email && (
            <a href={`mailto:${email}`} className="detail-action-link" title={`Email ${fullName}`}>
              <Icon name="mail" size={18} />
            </a>
          )}
          {phone && (
            <button
              className="detail-action-link"
              onClick={() => handleCopy(phone, "phone")}
              title="Copy Phone Number"
            >
              <Icon name={copyingPhone ? "check" : "copy"} size={18} />
            </button>
          )}
          {email && (
            <button
              className="detail-action-link"
              onClick={() => handleCopy(email, "email")}
              title="Copy Email Address"
            >
              <Icon name={copyingEmail ? "check" : "copy"} size={18} />
            </button>
          )}
        </div>

        {/* Main Details Info Grid */}
        <div className="detail-info-group">
          {/* Category Info */}
          <div className="info-item">
            <div className="info-item-icon">
              <span className={`category-dot ${category.toLowerCase()}`} style={{ display: "block", marginTop: "6px" }} />
            </div>
            <div className="info-item-content">
              <div className="info-item-label">Category</div>
              <div className="info-item-value" style={{ marginTop: "0.25rem" }}>
                <span className={`contact-card-category category-tag ${category.toLowerCase()}`}>
                  {category}
                </span>
              </div>
            </div>
          </div>

          {/* Phone Info */}
          <div className="info-item">
            <Icon name="phone" className="info-item-icon" size={18} />
            <div className="info-item-content">
              <div className="info-item-label">Mobile Phone</div>
              <div className="info-item-value">
                <span>{phone || <span style={{ color: "var(--text-muted)" }}>None</span>}</span>
                {phone && (
                  <button
                    className="info-item-copy-btn"
                    onClick={() => handleCopy(phone, "phone")}
                    title="Copy number"
                  >
                    <Icon name={copyingPhone ? "check" : "copy"} size={14} />
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Email Info */}
          <div className="info-item">
            <Icon name="mail" className="info-item-icon" size={18} />
            <div className="info-item-content">
              <div className="info-item-label">Email Address</div>
              <div className="info-item-value">
                <span>{email || <span style={{ color: "var(--text-muted)" }}>None</span>}</span>
                {email && (
                  <button
                    className="info-item-copy-btn"
                    onClick={() => handleCopy(email, "email")}
                    title="Copy email"
                  >
                    <Icon name={copyingEmail ? "check" : "copy"} size={14} />
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Birthday Info */}
          <div className="info-item">
            <Icon name="calendar" className="info-item-icon" size={18} />
            <div className="info-item-content">
              <div className="info-item-label">Birthday</div>
              <div className="info-item-value" style={{ flexDirection: "column", alignItems: "flex-start", gap: "2px" }}>
                <span>
                  {birthday ? (
                    new Date(birthday).toLocaleDateString("en-US", {
                      month: "long",
                      day: "numeric",
                      year: birthday.startsWith("0000") || birthday.startsWith("0001") || birthday.startsWith("0121") ? undefined : "numeric"
                    })
                  ) : (
                    <span style={{ color: "var(--text-muted)" }}>None</span>
                  )}
                </span>
                {birthdayMeta && (
                  <span className={`birthday-countdown ${birthdayMeta.class}`}>
                    {birthdayMeta.text}
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Notes Info */}
          <div className="info-item">
            <Icon name="fileText" className="info-item-icon" size={18} />
            <div className="info-item-content">
              <div className="info-item-label">Notes</div>
              <div style={{ marginTop: "0.4rem" }}>
                {notes ? (
                  <div className="detail-notes-box">{notes}</div>
                ) : (
                  <span style={{ color: "var(--text-muted)", fontSize: "0.9rem" }}>No notes added.</span>
                )}
              </div>
            </div>
          </div>

          {/* Created Date Info */}
          <div className="info-item">
            <Icon name="info" className="info-item-icon" size={18} />
            <div className="info-item-content">
              <div className="info-item-label">Date Added</div>
              <div className="info-item-value" style={{ fontSize: "0.85rem", color: "var(--text-secondary)" }}>
                {createdDateFormatted}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Action Buttons */}
      <div className="detail-footer-actions">
        <button className="btn btn-secondary" onClick={() => onEditClick(contact)}>
          <Icon name="edit" size={16} />
          Edit
        </button>
        <button className="btn btn-danger" onClick={() => onDeleteClick(id)}>
          <Icon name="trash" size={16} />
          Delete
        </button>
      </div>
    </div>
  );
}
