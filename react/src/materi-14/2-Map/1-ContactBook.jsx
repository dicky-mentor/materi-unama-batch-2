import { useState } from 'react';

function ContactBook() {
  const [contacts, setContacts] = useState(new Map());

  const addOrUpdateContact = (name, email) => {
    const newMap = new Map(contacts);
    newMap.set(name, email);
    setContacts(newMap);
  };

  const deleteContact = (name) => {
    const newMap = new Map(contacts);
    newMap.delete(name);
    setContacts(newMap);
  };

  console.log(contacts);

  return (
    <div>
      <h1>Buku Kontak</h1>
      <button onClick={() => addOrUpdateContact('John', 'john@example.com')}>
        Tambah/Update John
      </button>
      <button onClick={() => addOrUpdateContact('Alice', 'alice@example.com')}>
        Tambah/Update Alice
      </button>
      <button onClick={() => deleteContact('Alice')}>Hapus Alice</button>

      <h2>Daftar Kontak</h2>
      <ul>
        {[...contacts.entries()].map(([name, email]) => (
          <li key={name}>
            {name} : {email}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default ContactBook;
