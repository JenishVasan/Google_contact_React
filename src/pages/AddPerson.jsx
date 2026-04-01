import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { usePeople } from "../context/PeopleProvider";
import { TopBar } from "../components/TopBar";
import { PersonForm } from "../components/PersonForm";
import { Toast } from "../components/Toast";

export function AddPerson() {
  const navigate = useNavigate();
  const { addPerson } = usePeople();

  const [search, setSearch] = useState("");
  return (
    <div>
      <TopBar search={search} onSearch={setSearch} />
      <PersonForm
        title="New Person"
        subtitle="Add someone to your address book"
        onSubmit={data => {
          addPerson(data);
          navigate("/people");
        }}
        onCancel={() => navigate("/people")}
      />
      <Toast />
    </div>
  );
}
