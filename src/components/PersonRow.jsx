import React from "react";
import { Link } from "react-router-dom";
import { usePeople } from "../context/PeopleProvider";
import { IcoStar, IcoEdit, IcoTrash } from "./Icons";
import { getColor, getInitials, fullName } from "../utils/utils.js";

export function PersonRow({ person, selected, onSelect }) {
  const { toggleStar, deletePerson } = usePeople();
  return (
    <div className={`c-row${selected ? " sel" : ""}`}>
      <div className="c-chk" onClick={e => { e.preventDefault(); e.stopPropagation(); onSelect(person.id) }}>
        <input type="checkbox" checked={selected} onChange={() => onSelect(person.id)} onClick={e => e.stopPropagation()} />
      </div>
      <Link to={`/people/${person.id}`} style={{ display: "contents" }}>
        <div className="c-av" style={{ background: getColor(person) }}>{getInitials(person)}</div>
        <div className="c-info">
          <div className="c-name">{fullName(person)}</div>
          <div className="c-sub">{[person.jobTitle, person.company].filter(Boolean).join(" · ")}</div>
        </div>
        <div className="c-email">{person.email}</div>
        <div className="c-phone">{person.phone}</div>
      </Link>
      <div className="c-acts">
        <button className="ico-btn" style={{ color: person.starred ? "#f9ab00" : "#5f6368" }} title={person.starred ? "Unstar" : "Star"}
          onClick={e => { e.preventDefault(); e.stopPropagation(); toggleStar(person.id) }}>
          <IcoStar f={person.starred} />
        </button>
        <Link to={`/people/${person.id}/edit`} className="ico-btn" title="Edit" onClick={e => e.stopPropagation()}>
          <IcoEdit />
        </Link>
        <button className="ico-btn" style={{ color: "#d93025" }} title="Delete"
          onClick={e => { e.preventDefault(); e.stopPropagation(); deletePerson(person.id) }}>
          <IcoTrash />
        </button>
      </div>
    </div>
  );
}
