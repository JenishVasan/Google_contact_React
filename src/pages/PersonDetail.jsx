import React, { useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { usePeople } from "../context/PeopleProvider";
import { TopBar } from "../components/TopBar";
import { Toast } from "../components/Toast";
import { IcoBack, IcoStar, IcoEdit, IcoTrash, IcoEmail, IcoPhone, IcoBrief, IcoMap, IcoNote } from "../components/Icons";
import { getColor, getInitials, fullName } from "../utils/utils.js";
import { LABEL_COLORS } from "../components/Sidebar";

export function PersonDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getPerson, deletePerson, toggleStar } = usePeople();
  const [search, setSearch] = useState("");
  const person = getPerson(id);

  if (!person) return (
    <div>
      <TopBar search={search} onSearch={setSearch} />
      <div className="empty-st mt-5">
        <div style={{ fontSize: 48, opacity: .25 }}>🔍</div>
        <h5 style={{ color: "#5f6368" }}>Person not found</h5>
        <Link to="/people" className="btn btn-primary rounded-pill px-4">Back to People</Link>
      </div>
    </div>
  );

  const lColor = LABEL_COLORS[person.label] || "#5f6368";

  return (
    <div>
      <TopBar search={search} onSearch={setSearch} />
      <div className="detail-wrap">
        <Link to="/people" className="back-btn mb-3 d-inline-flex"><IcoBack />&nbsp;People</Link>

        <div className="d-hero">
          <div className="d-av" style={{ background: getColor(person) }}>{getInitials(person)}</div>
          <div className="flex-fill">
            <h3 style={{ fontFamily: "'Google Sans',sans-serif", fontWeight: 400, marginBottom: 4 }}>{fullName(person)}</h3>
            {(person.jobTitle || person.company) && (
              <p className="text-muted mb-2">{[person.jobTitle, person.company].filter(Boolean).join(" · ")}</p>
            )}
            {person.label && (
              <span className="g-chip mb-3 d-inline-flex" style={{ background: lColor + "22", color: lColor }}>{person.label}</span>
            )}
            <div className="d-flex flex-wrap gap-2 mt-2">
              <button className={`btn-act${person.starred ? " btn btn-warning btn-sm" : ""}`} style={person.starred ? { borderRadius: 20, background: "#fef9e7", border: "1px solid #fdd663", color: "#b06000" } : {}}
                onClick={() => toggleStar(person.id)}>
                <IcoStar f={person.starred} />&nbsp;{person.starred ? "Unstar" : "Star"}
              </button>
              <Link to={`/people/${person.id}/edit`} className="btn-act primary"><IcoEdit />&nbsp;Edit</Link>
              <button className="btn-act danger" onClick={() => { deletePerson(person.id); navigate("/people") }}>
                <IcoTrash />&nbsp;Delete
              </button>
            </div>
          </div>
        </div>

        {(person.email || person.phone) && (
          <div className="d-section">
            <h6>Person Info</h6>
            {person.email && (
              <div className="d-field">
                <span style={{ color: "#5f6368", marginTop: 2 }}><IcoEmail /></span>
                <div><a href={`mailto:${person.email}`} className="d-fv" style={{ color: "#1a73e8", textDecoration: "none" }}>{person.email}</a><div className="d-fl">Email</div></div>
              </div>
            )}
            {person.phone && (
              <div className="d-field">
                <span style={{ color: "#5f6368", marginTop: 2 }}><IcoPhone /></span>
                <div><a href={`tel:${person.phone}`} className="d-fv" style={{ color: "#1a73e8", textDecoration: "none" }}>{person.phone}</a><div className="d-fl">Phone</div></div>
              </div>
            )}
          </div>
        )}

        {(person.company || person.jobTitle) && (
          <div className="d-section">
            <h6>Work</h6>
            {person.company && (
              <div className="d-field">
                <span style={{ color: "#5f6368", marginTop: 2 }}><IcoBrief /></span>
                <div><div className="d-fv">{person.company}</div><div className="d-fl">Company</div></div>
              </div>
            )}
            {person.jobTitle && (
              <div className="d-field">
                <span style={{ color: "transparent", marginTop: 2 }}><IcoBrief /></span>
                <div><div className="d-fv">{person.jobTitle}</div><div className="d-fl">Job Title</div></div>
              </div>
            )}
          </div>
        )}

        {person.address && (
          <div className="d-section">
            <h6>Address</h6>
            <div className="d-field">
              <span style={{ color: "#5f6368", marginTop: 2 }}><IcoMap /></span>
              <div><div className="d-fv">{person.address}</div><div className="d-fl">Address</div></div>
            </div>
          </div>
        )}

        {person.notes && (
          <div className="d-section">
            <h6>Notes</h6>
            <div className="d-field">
              <span style={{ color: "#5f6368", marginTop: 2 }}><IcoNote /></span>
              <div><div className="d-fv">{person.notes}</div></div>
            </div>
          </div>
        )}
      </div>
      <Toast />
    </div>
  );
}
