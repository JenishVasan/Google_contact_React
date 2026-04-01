import { useState, createContext, useContext ,useEffect} from "react";
import { getData ,setData} from "../utils/GetAndSetData.js";
import {getRestore,setRestore} from '../utils/RestoreDelete.js';

const Ctx = createContext(null);

export function PeopleProvider({ children }) {
  const [toast, setToast] = useState(null);
  const [people, setPeople] = useState(getData());
  
  const showToast = (msg, action, cb) => {
    setToast({ msg, action, cb });
    setTimeout(() => setToast(null), 4000);
  };

  const addPerson = (data) => {
    const id = Date.now();
    setPeople(prev => [...prev, { ...data, id }]);
    showToast("Person added");
    return id;
  };

  const updatePerson = (id, data) => { 
    setPeople(prev => prev.map((rec)=>{
      if(String(rec.id) === String(id)){
          return {...rec,...data};
      }else{
        return rec;
      }
    }));
    showToast("Action: Save Person"); 
  };

  const [trash,setTrash] = useState(getRestore());

  const deletePerson = (id) => {
    const personToDelete = people.find(c => String(c.id) === String(id));
    if (personToDelete) {
      setPeople(prev => prev.filter(c => String(c.id) !== String(id)));
      setTrash(prev => [...prev, { ...personToDelete, deletedAt: Date.now() }]);
      showToast("Person moved to trash");
    }
  };

  useEffect(() => {
    setRestore(trash);
  }, [trash]);

  const toggleStar = (id) => { 
    setPeople(prev => prev.map(c=>String(c.id)===String(id)?{
      ...c,starred:!c.starred
    }:c
   ));
    showToast("Action : Toggle Star"); 
  };
  
  
  useEffect(() => {
    setData(people);
  },[people])

  const restorePerson = (id) => {
    const personToRestore = trash.find(c => String(c.id) === String(id));
    if (personToRestore) {
      setTrash(prev => prev.filter(c => String(c.id) !== String(id)));
      const { deletedAt, ...rest } = personToRestore;
      setPeople(prev => [...prev, rest]);
      showToast("Person restored");
    }
  };

  const delFromTrash = (id) => {
    setTrash(prev => prev.filter(c => String(c.id) !== String(id)));
    showToast("Deleted permanently");
  };

  const getPerson = (id) => people.find(c => String(c.id) === String(id));

  return (
    <Ctx.Provider value={{
      people,
      trash,
      toast,
      setToast,
      addPerson,
      updatePerson,
      deletePerson,
      toggleStar,
      restorePerson,
      delFromTrash,
      getPerson
    }}>
      {children}
    </Ctx.Provider>
  );
}

export const usePeople = () => useContext(Ctx);
