import React from "react";
import { Link, useLocation } from "react-router-dom";
import { usePeople } from "../context/PeopleProvider";
import { IcoMenu, IcoPeople, IcoStar, IcoTag, IcoTrash, IcoAdd } from "./Icons";

export const LABEL_COLORS = { Work: "#1a73e8", Friends: "#34A853", Family: "#EA4335", Other: "#5f6368" };

export function Sidebar({ open, onToggle }) {
  const { people, trash } = usePeople();
  const favCount = people.filter(c => c.starred).length;
  const loc = useLocation();

  const NavI = ({ to, end, icon, label, badge, badgeBg }) => {
    const isActive = to === "/people" ? loc.pathname === "/people" || (loc.pathname.startsWith("/people") && !loc.pathname.includes("new") && !loc.search.includes("label")) : loc.pathname === to || loc.search.includes(to.split("?label=")[1] || "NOMATCH");
    return (
      <Link to={to} className={`nav-i ${isActive ? "active" : ""}`}>
        <span className="nav-ico">{icon}</span>
        {open && <span className="nav-lbl">{label}</span>}
        {open && badge > 0 && <span className="nav-badge text-white" style={{ background: badgeBg || "var(--g-blue)" }}>{badge}</span>}
      </Link>
    );
  };

  return (
    <aside className={`g-sidebar${open ? "" : " collapsed"}`}>
      
      <div className="sb-header">
        <button className="hmbg" onClick={onToggle}><IcoMenu /></button>
        {open && (
          <Link to="/people" className="sb-logo">
            <span className="d-flex gap-1 me-1">
              {["#4285F4", "#EA4335", "#FBBC05", "#34A853"].map((c, i) => (
                <span key={i} style={{ width: 8, height: 8, borderRadius: "50%", background: c, display: "inline-block" }} />
              ))}
            </span>
            <span className="sb-logo-text">Address Book</span>
          </Link>
        )}
      </div>

      <div style={{ padding: "12px 8px" }}>
        <Link to="/people/new" className="nav-i" style={{ background: "#e8f0fe", color: "#1a73e8", margin: 0 }}>
          <span className="nav-ico" style={{ color: "#1a73e8" }}><IcoAdd /></span>
          {open && <span className="nav-lbl fw-semibold" style={{ color: "#1a73e8" }}>New Person</span>}
        </Link>
      </div>

      <nav className="sb-nav">
        <NavI to="/people" icon={<IcoPeople />} label="People" badge={people.length} />
        <NavI to="/favorites" icon={<span style={{ color: favCount ? "#f9ab00" : "#5f6368" }}><IcoStar f={favCount > 0} /></span>} label="Favorites" badge={favCount} />
        <div className="sb-div" />
        {open && <div className="sb-sec">Labels</div>}
        {["Work", "Friends", "Family"].map(lbl => (
          <Link key={lbl} to={`/people?label=${lbl}`} className={`nav-i${loc.search === `?label=${lbl}` ? " active" : ""}`}>
            <span className="nav-ico" style={{ color: LABEL_COLORS[lbl] }}><IcoTag /></span>
            {open && <span className="nav-lbl">{lbl}</span>}
            {open && <span className="nav-badge text-white" style={{ background: LABEL_COLORS[lbl] }}>{people.filter(c => c.label === lbl).length}</span>}
          </Link>
        ))}
        <div className="sb-div" />
        <NavI to="/trash" icon={<IcoTrash />} label="Trash" badge={trash.length} badgeBg="#d93025" />
      </nav>

      
    </aside>
  );
}
