import { useState, useCallback, useEffect } from 'react';

function TodoItem({ onToggle }) {
  useEffect(() => {
    console.log('onToggle berubah');
  }, [onToggle]);

  return <button onClick={onToggle}>Toggle</button>;
}

function TodoList() {
  const [todos, setTodos] = useState(['Learn React', 'Write Code']);
  const [filter, setFilter] = useState('');

  const toggleFirst = useCallback(() => {
    console.log('Toggled!');
  }, []);

  return (
    <div>
      <input
        type="text"
        value={filter}
        onChange={(e) => setFilter(e.target.value)}
      />

      <TodoItem onToggle={toggleFirst} />
      <ul>
        {todos.map((data) => (
          <li>{data}</li>
        ))}
      </ul>
    </div>
  );
}

export default TodoList;
