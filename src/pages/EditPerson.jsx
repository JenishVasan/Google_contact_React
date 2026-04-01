import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { usePeople } from "../context/PeopleProvider";
import { TopBar } from "../components/TopBar";
import { PersonForm } from "../components/PersonForm";
import { Toast } from "../components/Toast";
import { fullName } from "../utils/utils.js";

export function EditPerson() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getPerson, updatePerson } = usePeople();
  const [search, setSearch] = useState("");
  const person = getPerson(id);
  if (!person) {
    navigate("/people");
    return null;
  }
  return (
    <div>
      <TopBar search={search} onSearch={setSearch} />
      <PersonForm
        title="Edit Person"
        subtitle={`Editing ${fullName(person)}`}
        initial={person}
        onSubmit={data => {
          updatePerson(person.id, data);
          navigate("/people");
        }}
        onCancel={() => navigate("/people")}
      />
      <Toast />
    </div>
  );
}
