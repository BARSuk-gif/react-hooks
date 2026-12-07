import { useState } from 'react';
import './App.css';
import List from './components/List';
import Details from './components/Details';
import type { Info } from './types';

function App() {
  const [selectedUser, setSelectedUser] = useState<Info | null>(null)

  const handleSelect = (user: Info) => {
    setSelectedUser(user);
  }

  return (
    <div className="container">
      <div>
        <List
          onSelect={handleSelect}
          selectedId={selectedUser?.id ?? null}
        />
      </div>
      <div>
        <Details 
          key={selectedUser?.id ?? 'empty'}
          info={selectedUser} 
        />
      </div>
    </div>
  )
}

export default App
