import React, { useState, useEffect, useRef } from "react";
import Sidebar from "./components/Sidebar";
import Dashboard from "./components/Dashboard";
import ContactList from "./components/ContactList";
import ContactDetail from "./components/ContactDetail";
import ContactModal from "./components/ContactModal";
import Toast from "./components/Toast";
import { Icon } from "./components/icons";
import { DEFAULT_CONTACTS } from "./utils/mockData";

export default function App() {
  // 1. Core State
  const [contacts, setContacts] = useState(() => {
    try {
      const stored = localStorage.getItem("contacts");
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed;
        }
      }
    } catch (e) {
      console.error("Failed to load contacts from LocalStorage", e);
    }
    // Seed default contacts on first load
    localStorage.setItem("contacts", JSON.stringify(DEFAULT_CONTACTS));
    return DEFAULT_CONTACTS;
  });

  const [currentView, setCurrentView] = useState("dashboard"); // 'dashboard' or 'contacts'
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [filterFavorites, setFilterFavorites] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("name-asc");
  const [activeContactId, setActiveContactId] = useState(null);

  // Modal State
  const [showModal, setShowModal] = useState(false);
  const [editingContact, setEditingContact] = useState(null);

  // Responsive Drawer
  const [mobileOpen, setMobileOpen] = useState(false);

  // Toast Stack State
  const [toasts, setToasts] = useState([]);

  // Theme State
  const [theme, setTheme] = useState(() => {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "dark" || savedTheme === "light") {
      return savedTheme;
    }
    // Match system preferences
    if (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) {
      return "dark";
    }
    return "light";
  });

  // Reference for file upload
  const fileInputRef = useRef(null);

  // 2. Synchronize states with Local Storage
  useEffect(() => {
    localStorage.setItem("contacts", JSON.stringify(contacts));
  }, [contacts]);

  useEffect(() => {
    localStorage.setItem("theme", theme);
    if (theme === "dark") {
      document.documentElement.classList.add("dark-mode");
    } else {
      document.documentElement.classList.remove("dark-mode");
    }
  }, [theme]);

  // 3. Custom Toast Notification Dispatches
  const addToast = (message, type = "success") => {
    const id = Date.now().toString() + Math.random().toString(36).substring(2, 7);
    setToasts((prev) => [...prev, { id, message, type }]);
  };

  const removeToast = (id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // 4. Contact Handlers (CRUD)
  const handleSelectContact = (id) => {
    setActiveContactId(id);
    // On mobile, if a card is selected, it will open the drawer (handled by detail-panel class)
  };

  const handleFavoriteToggle = (id) => {
    setContacts((prev) =>
      prev.map((c) => {
        if (c.id === id) {
          const updatedState = !c.favorite;
          addToast(
            updatedState
              ? `${c.firstName} added to Favorites! ❤️`
              : `${c.firstName} removed from Favorites.`,
            "success"
          );
          return { ...c, favorite: updatedState };
        }
        return c;
      })
    );
  };

  const handleDeleteContact = (id) => {
    const contactToDelete = contacts.find((c) => c.id === id);
    if (!contactToDelete) return;

    const confirmed = window.confirm(
      `Are you sure you want to delete ${contactToDelete.firstName} ${contactToDelete.lastName || ""}?`
    );
    if (!confirmed) return;

    setContacts((prev) => prev.filter((c) => c.id !== id));
    if (activeContactId === id) {
      setActiveContactId(null);
    }
    addToast(`${contactToDelete.firstName} has been deleted.`, "danger");
  };

  const handleEditClick = (contact) => {
    setEditingContact(contact);
    setShowModal(true);
  };

  const handleSaveContact = (formData) => {
    if (editingContact) {
      // Update existing contact
      setContacts((prev) =>
        prev.map((c) => (c.id === editingContact.id ? { ...formData, id: editingContact.id } : c))
      );
      addToast(`${formData.firstName} updated successfully!`, "success");
      setActiveContactId(editingContact.id); // Refresh active view
    } else {
      // Create new contact
      const newContact = {
        ...formData,
        id: Date.now().toString(),
        createdAt: new Date().toISOString(),
        favorite: false
      };
      setContacts((prev) => [newContact, ...prev]);
      addToast(`${formData.firstName} created successfully!`, "success");
      setActiveContactId(newContact.id); // Auto-select new contact
      setCurrentView("contacts"); // View contacts list
    }
    setShowModal(false);
    setEditingContact(null);
  };

  const handleViewContactFromRecent = (id) => {
    setSelectedCategory("all");
    setFilterFavorites(false);
    setActiveContactId(id);
    setCurrentView("contacts");
  };

  // 5. Database Export & Import
  const handleExport = () => {
    try {
      const dataStr = JSON.stringify(contacts, null, 2);
      const dataUri = "data:application/json;charset=utf-8," + encodeURIComponent(dataStr);

      const exportFileDefaultName = `contacts_backup_${new Date().toISOString().slice(0, 10)}.json`;

      const linkElement = document.createElement("a");
      linkElement.setAttribute("href", dataUri);
      linkElement.setAttribute("download", exportFileDefaultName);
      linkElement.click();

      addToast("Database exported successfully!", "success");
    } catch (e) {
      addToast("Export failed.", "danger");
    }
  };

  const handleImportClick = () => {
    fileInputRef.current.click();
  };

  const handleFileImport = (e) => {
    const fileReader = new FileReader();
    const file = e.target.files[0];
    if (!file) return;

    fileReader.onload = (event) => {
      try {
        const parsed = JSON.parse(event.target.result);

        // Simple validation checks
        if (!Array.isArray(parsed)) {
          throw new Error("Invalid structure: Database must be a JSON array.");
        }

        const isValid = parsed.every(
          (item) =>
            item.id &&
            item.firstName &&
            typeof item.firstName === "string" &&
            item.category &&
            item.avatar
        );

        if (!isValid) {
          throw new Error("Required fields (id, firstName, category, avatar) are missing in some entries.");
        }

        // Format timestamps or set default if missing
        const formatted = parsed.map((item) => ({
          ...item,
          createdAt: item.createdAt || new Date().toISOString(),
          favorite: !!item.favorite
        }));

        setContacts(formatted);
        setActiveContactId(null);
        addToast(`Successfully imported ${formatted.length} contacts!`, "success");
      } catch (err) {
        addToast(`Import failed: ${err.message}`, "danger");
      }
      // Reset input value to allow uploading same file again
      e.target.value = null;
    };

    fileReader.readAsText(file);
  };

  // Get active contact object
  const activeContact = contacts.find((c) => c.id === activeContactId) || null;

  return (
    <div className="app-layout">
      {/* Mobile Sticky Header */}
      <div className="mobile-header">
        <button
          className="mobile-burger-btn"
          onClick={() => setMobileOpen(true)}
          title="Open Sidebar"
        >
          <Icon name="menu" size={24} />
        </button>
        <div className="sidebar-logo" style={{ marginBottom: 0, fontSize: "1.25rem" }}>
          <div className="sidebar-logo-icon" style={{ width: "30px", height: "30px" }}>
            <Icon name="user" size={14} />
          </div>
          <span>Contactify</span>
        </div>
        <button
          className="btn btn-secondary btn-icon"
          onClick={() => {
            setEditingContact(null);
            setShowModal(true);
          }}
          title="Add New Contact"
        >
          <Icon name="plus" size={18} />
        </button>
      </div>

      {/* Navigation Drawer Sidebar */}
      <Sidebar
        currentView={currentView}
        setCurrentView={setCurrentView}
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
        filterFavorites={filterFavorites}
        setFilterFavorites={setFilterFavorites}
        contacts={contacts}
        theme={theme}
        setTheme={setTheme}
        mobileOpen={mobileOpen}
        setMobileOpen={setMobileOpen}
        onAddClick={() => {
          setEditingContact(null);
          setShowModal(true);
        }}
      />

      {/* Main Panel Content Area */}
      <main className="main-content">
        {currentView === "dashboard" ? (
          <Dashboard
            contacts={contacts}
            setCurrentView={setCurrentView}
            setSelectedCategory={setSelectedCategory}
            setFilterFavorites={setFilterFavorites}
            onViewContact={handleViewContactFromRecent}
            onAddClick={() => {
              setEditingContact(null);
              setShowModal(true);
            }}
            onExport={handleExport}
            onImportClick={handleImportClick}
          />
        ) : (
          <div className={`contacts-workspace ${!activeContactId ? "full-width" : ""}`}>
            <ContactList
              contacts={contacts}
              activeContactId={activeContactId}
              onSelectContact={handleSelectContact}
              onFavoriteToggle={handleFavoriteToggle}
              onEditClick={handleEditClick}
              onDeleteClick={handleDeleteContact}
              onAddClick={() => {
                setEditingContact(null);
                setShowModal(true);
              }}
              searchQuery={searchQuery}
              setSearchQuery={setSearchQuery}
              sortBy={sortBy}
              setSortBy={setSortBy}
              selectedCategory={selectedCategory}
              filterFavorites={filterFavorites}
            />

            {/* Side Detail Card View */}
            <ContactDetail
              contact={activeContact}
              onClose={() => setActiveContactId(null)}
              onFavoriteToggle={handleFavoriteToggle}
              onEditClick={handleEditClick}
              onDeleteClick={handleDeleteContact}
              addToast={addToast}
            />
          </div>
        )}
      </main>

      {/* Edit/Create Form Modal */}
      <ContactModal
        isOpen={showModal}
        onClose={() => {
          setShowModal(false);
          setEditingContact(null);
        }}
        onSave={handleSaveContact}
        contact={editingContact}
      />

      {/* Toast Alert Stack */}
      <Toast toasts={toasts} removeToast={removeToast} />

      {/* Hidden File Input for JSON imports */}
      <input
        type="file"
        ref={fileInputRef}
        style={{ display: "none" }}
        accept=".json"
        onChange={handleFileImport}
      />
    </div>
  );
}
