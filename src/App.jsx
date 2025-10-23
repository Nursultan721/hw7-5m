import axios from 'axios';
import { Fragment, useEffect, useState } from 'react';

const App = () => {
  const [tasks, setTasks] = useState([]);
  
  const [state, setState] = useState({
    task: '',
    category: 'easy', // ✅ значение по умолчанию
  });

  const getTasks = () => {
    axios.get('http://localhost:5000/tasks')
      .then(({ data }) => setTasks(data))
      .catch(e => console.error('Ошибка при получении задач:', e));
  };

  useEffect(() => {
    getTasks();
  }, []);

  const onAddTask = (state) => {
    if (!state.task.trim()) return;
    axios.post('http://localhost:5000/tasks', state)
      .then(() => {
        getTasks();
        console.log('Успешно добавлено');
        setState({ task: '', category: 'easy' }); // сбрасываем в easy
      })
      .catch(e => console.error('Ошибка при добавлении задачи:', e));
  };

  const onTaskChange = (e) => {
    const { name, value } = e.target;
    setState(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  return (
    <Fragment>
      <div>
        <input
          type="text"
          name="task"
          placeholder="Введите задачу"
          value={state.task}
          onChange={onTaskChange}
        />

        <select
          name="category"
          value={state.category}
          onChange={onTaskChange}
        >
          <option value="easy">Easy</option>
          <option value="medium">Medium</option>
          <option value="hard">Hard</option>
        </select>

        <button onClick={() => onAddTask(state)}>Добавить задачу</button>
      </div>

      <div>
        {tasks.map((task) => (
          <h2 key={task.id}>
            {task.task} <span style={{ color: 'gray' }}>({task.category})</span>
          </h2>
        ))}
      </div>
    </Fragment>
  );
};

export default App;
