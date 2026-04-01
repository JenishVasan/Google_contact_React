import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";

import { BootstrapCSS, AppStyles } from "../styles/styles";
import { PeopleProvider } from "../context/PeopleProvider";
import { Sidebar } from "./Sidebar";

import { PeopleList } from "../pages/PeopleList";
import { AddPerson } from "../pages/AddPerson";
import { PersonDetail } from "../pages/PersonDetail";
import { EditPerson } from "../pages/EditPerson";
import { Favorites } from "../pages/Favorites";
import { Trash } from "../pages/Trash";

export default function AddressBookApp() {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  return (
    <PeopleProvider>
      <Router>
        <BootstrapCSS />
        <AppStyles />
        <div className="app-root">
          <Sidebar open={sidebarOpen} onToggle={() => setSidebarOpen(o => !o)} />
          <main className={`main-content ${sidebarOpen ? "s-open" : "s-closed"}`}>
            <Routes>
              <Route path="/" element={<Navigate to="/people" replace />} />
              <Route path="/people" element={<PeopleList />} />
              <Route path="/people/new" element={<AddPerson />} />
              <Route path="/people/:id" element={<PersonDetail />} />
              <Route path="/people/:id/edit" element={<EditPerson />} />
              <Route path="/favorites" element={<Favorites />} />
              <Route path="/trash" element={<Trash />} />
            </Routes>
          </main>
        </div>
      </Router>
    </PeopleProvider>
  );
}
