import React, { useState, useEffect } from "react";
import { Icon } from "./icons";
import { AVATAR_GRADIENTS, AVATAR_EMOJIS, CATEGORIES } from "../utils/mockData";

export default function ContactModal({ isOpen, onClose, onSave, contact = null }) {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    phone: "",
    email: "",
    company: "",
    jobTitle: "",
    category: "Work",
    birthday: "",
    notes: "",
    avatar: {
      type: "initials",
      bg: AVATAR_GRADIENTS[0],
      emoji: AVATAR_EMOJIS[0],
      initials: ""
    }
  });

  const [errors, setErrors] = useState({});

  // Sync state if editing a contact
  useEffect(() => {
    if (contact) {
      setFormData({
        ...contact,
        // Fallbacks for any missing details
        firstName: contact.firstName || "",
        lastName: contact.lastName || "",
        phone: contact.phone || "",
        email: contact.email || "",
        company: contact.company || "",
        jobTitle: contact.jobTitle || "",
        category: contact.category || "Work",
        birthday: contact.birthday || "",
        notes: contact.notes || "",
        avatar: contact.avatar || {
          type: "initials",
          bg: AVATAR_GRADIENTS[0],
          emoji: AVATAR_EMOJIS[0],
          initials: ""
        }
      });
    } else {
      // Reset for creation
      setFormData({
        firstName: "",
        lastName: "",
        phone: "",
        email: "",
        company: "",
        jobTitle: "",
        category: "Work",
        birthday: "",
        notes: "",
        avatar: {
          type: "initials",
          bg: AVATAR_GRADIENTS[0],
          emoji: AVATAR_EMOJIS[0],
          initials: ""
        }
      });
    }
    setErrors({});
  }, [contact, isOpen]);

  // Generate default initials when names change and avatar type is initials
  useEffect(() => {
    if (!contact) {
      const fChar = formData.firstName ? formData.firstName.charAt(0).toUpperCase() : "";
      const lChar = formData.lastName ? formData.lastName.charAt(0).toUpperCase() : "";
      const generated = (fChar + lChar).slice(0, 2);

      setFormData((prev) => ({
        ...prev,
        avatar: {
          ...prev.avatar,
          initials: prev.avatar.initials ? prev.avatar.initials : generated
        }
      }));
    }
  }, [formData.firstName, formData.lastName]);

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));

    // Clear error
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: null }));
    }
  };

  const handleAvatarChange = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      avatar: {
        ...prev.avatar,
        [field]: value
      }
    }));
  };

  const validate = () => {
    const tempErrors = {};
    if (!formData.firstName.trim()) {
      tempErrors.firstName = "First name is required";
    }

    if (formData.email.trim()) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(formData.email)) {
        tempErrors.email = "Please enter a valid email address";
      }
    }

    if (formData.phone.trim()) {
      // Basic phone check (allowing +, spaces, dashes, parentheses, numbers)
      const phoneRegex = /^[\d\s+\-()]{5,20}$/;
      if (!phoneRegex.test(formData.phone)) {
        tempErrors.phone = "Please enter a valid phone number (min 5 chars)";
      }
    }

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    // Build default initials if they are still blank
    let finalInitials = formData.avatar.initials.trim().toUpperCase();
    if (!finalInitials) {
      const fChar = formData.firstName ? formData.firstName.charAt(0).toUpperCase() : "";
      const lChar = formData.lastName ? formData.lastName.charAt(0).toUpperCase() : "";
      finalInitials = (fChar + lChar || "C").slice(0, 2);
    }

    const payload = {
      ...formData,
      avatar: {
        ...formData.avatar,
        initials: finalInitials
      }
    };

    onSave(payload);
  };

  const activeInitials =
    formData.avatar.initials ||
    (
      (formData.firstName ? formData.firstName.charAt(0).toUpperCase() : "") +
      (formData.lastName ? formData.lastName.charAt(0).toUpperCase() : "")
    ).slice(0, 2) ||
    "C";

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-container" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>{contact ? "Edit Contact" : "Add New Contact"}</h2>
          <button className="modal-close" onClick={onClose} title="Cancel">
            <Icon name="x" size={18} />
          </button>
        </div>

        <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", flexGrow: 1, overflow: "hidden" }}>
          <div className="modal-body">
            {/* Avatar Designer Section */}
            <div className="avatar-designer">
              <div className="designer-preview">
                <div className="designer-avatar-preview" style={{ background: formData.avatar.bg }}>
                  {formData.avatar.type === "emoji" ? formData.avatar.emoji : activeInitials}
                </div>
              </div>

              <div className="designer-controls">
                <div className="avatar-type-select">
                  <button
                    type="button"
                    className={`avatar-type-btn ${formData.avatar.type === "initials" ? "active" : ""}`}
                    onClick={() => handleAvatarChange("type", "initials")}
                  >
                    Use Initials
                  </button>
                  <button
                    type="button"
                    className={`avatar-type-btn ${formData.avatar.type === "emoji" ? "active" : ""}`}
                    onClick={() => handleAvatarChange("type", "emoji")}
                  >
                    Use Emoji
                  </button>
                </div>

                {/* Color Gradients Picker */}
                <div className="gradients-row">
                  {AVATAR_GRADIENTS.map((grad, i) => (
                    <button
                      key={i}
                      type="button"
                      className={`gradient-dot-btn ${formData.avatar.bg === grad ? "active" : ""}`}
                      style={{ background: grad }}
                      onClick={() => handleAvatarChange("bg", grad)}
                    />
                  ))}
                </div>

                {/* Conditional Fields based on avatar type */}
                {formData.avatar.type === "emoji" ? (
                  <div className="emojis-row">
                    {AVATAR_EMOJIS.map((emoji) => (
                      <button
                        key={emoji}
                        type="button"
                        className={`emoji-btn ${formData.avatar.emoji === emoji ? "active" : ""}`}
                        onClick={() => handleAvatarChange("emoji", emoji)}
                      >
                        {emoji}
                      </button>
                    ))}
                  </div>
                ) : (
                  <div className="initials-input-wrapper">
                    <label>Initials:</label>
                    <input
                      type="text"
                      maxLength="2"
                      value={formData.avatar.initials}
                      onChange={(e) => handleAvatarChange("initials", e.target.value.toUpperCase())}
                      placeholder={activeInitials}
                    />
                  </div>
                )}
              </div>
            </div>

            {/* Form Fields Grid */}
            <div className="form-grid">
              {/* First Name */}
              <div className="form-group">
                <label htmlFor="firstName">First Name *</label>
                <input
                  type="text"
                  id="firstName"
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleChange}
                  className={errors.firstName ? "error" : ""}
                  placeholder="e.g. John"
                />
                {errors.firstName && <span className="error-message">{errors.firstName}</span>}
              </div>

              {/* Last Name */}
              <div className="form-group">
                <label htmlFor="lastName">Last Name</label>
                <input
                  type="text"
                  id="lastName"
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleChange}
                  placeholder="e.g. Smith"
                />
              </div>

              {/* Phone */}
              <div className="form-group">
                <label htmlFor="phone">Phone Number</label>
                <input
                  type="text"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className={errors.phone ? "error" : ""}
                  placeholder="e.g. +1 (555) 019-2834"
                />
                {errors.phone && <span className="error-message">{errors.phone}</span>}
              </div>

              {/* Email */}
              <div className="form-group">
                <label htmlFor="email">Email Address</label>
                <input
                  type="text"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className={errors.email ? "error" : ""}
                  placeholder="e.g. john.smith@domain.com"
                />
                {errors.email && <span className="error-message">{errors.email}</span>}
              </div>

              {/* Company */}
              <div className="form-group">
                <label htmlFor="company">Company</label>
                <input
                  type="text"
                  id="company"
                  name="company"
                  value={formData.company}
                  onChange={handleChange}
                  placeholder="e.g. Google"
                />
              </div>

              {/* Job Title */}
              <div className="form-group">
                <label htmlFor="jobTitle">Job Title</label>
                <input
                  type="text"
                  id="jobTitle"
                  name="jobTitle"
                  value={formData.jobTitle}
                  onChange={handleChange}
                  placeholder="e.g. Software Engineer"
                />
              </div>

              {/* Category */}
              <div className="form-group">
                <label htmlFor="category">Category / Group</label>
                <select
                  id="category"
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                >
                  {CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>

              {/* Birthday */}
              <div className="form-group">
                <label htmlFor="birthday">Birthday</label>
                <input
                  type="date"
                  id="birthday"
                  name="birthday"
                  value={formData.birthday}
                  onChange={handleChange}
                />
              </div>

              {/* Notes */}
              <div className="form-group full-width">
                <label htmlFor="notes">Notes</label>
                <textarea
                  id="notes"
                  name="notes"
                  rows="3"
                  value={formData.notes}
                  onChange={handleChange}
                  placeholder="Add any additional details or context here..."
                />
              </div>
            </div>
          </div>

          <div className="modal-footer">
            <button type="button" className="btn btn-secondary" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              <Icon name="check" size={16} />
              Save Contact
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
