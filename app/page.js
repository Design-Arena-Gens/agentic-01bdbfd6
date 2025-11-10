'use client';

import { useState } from 'react';

export default function Home() {
  const [activeTab, setActiveTab] = useState('calculator');
  const [calcInput, setCalcInput] = useState('');
  const [calcResult, setCalcResult] = useState('');
  const [todoInput, setTodoInput] = useState('');
  const [todos, setTodos] = useState([]);
  const [noteInput, setNoteInput] = useState('');
  const [notes, setNotes] = useState([]);

  const handleCalculate = () => {
    try {
      const result = eval(calcInput);
      setCalcResult(result);
    } catch (error) {
      setCalcResult('Error');
    }
  };

  const addTodo = () => {
    if (todoInput.trim()) {
      setTodos([...todos, { id: Date.now(), text: todoInput, done: false }]);
      setTodoInput('');
    }
  };

  const toggleTodo = (id) => {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, done: !todo.done } : todo
    ));
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  const addNote = () => {
    if (noteInput.trim()) {
      setNotes([...notes, { id: Date.now(), text: noteInput }]);
      setNoteInput('');
    }
  };

  const deleteNote = (id) => {
    setNotes(notes.filter(note => note.id !== id));
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h1 style={styles.title}>🤝 Asisten Bantuan</h1>
        <p style={styles.subtitle}>Alat bantuan untuk memudahkan aktivitas Anda</p>
      </div>

      <div style={styles.tabs}>
        <button
          style={{...styles.tab, ...(activeTab === 'calculator' ? styles.activeTab : {})}}
          onClick={() => setActiveTab('calculator')}
        >
          🔢 Kalkulator
        </button>
        <button
          style={{...styles.tab, ...(activeTab === 'todo' ? styles.activeTab : {})}}
          onClick={() => setActiveTab('todo')}
        >
          ✅ Daftar Tugas
        </button>
        <button
          style={{...styles.tab, ...(activeTab === 'notes' ? styles.activeTab : {})}}
          onClick={() => setActiveTab('notes')}
        >
          📝 Catatan
        </button>
        <button
          style={{...styles.tab, ...(activeTab === 'timer' ? styles.activeTab : {})}}
          onClick={() => setActiveTab('timer')}
        >
          ⏰ Timer
        </button>
      </div>

      <div style={styles.content}>
        {activeTab === 'calculator' && (
          <div style={styles.section}>
            <h2 style={styles.sectionTitle}>Kalkulator</h2>
            <input
              type="text"
              value={calcInput}
              onChange={(e) => setCalcInput(e.target.value)}
              placeholder="Masukkan perhitungan (contoh: 2+2)"
              style={styles.input}
              onKeyPress={(e) => e.key === 'Enter' && handleCalculate()}
            />
            <button onClick={handleCalculate} style={styles.button}>
              Hitung
            </button>
            {calcResult !== '' && (
              <div style={styles.result}>
                Hasil: <strong>{calcResult}</strong>
              </div>
            )}
          </div>
        )}

        {activeTab === 'todo' && (
          <div style={styles.section}>
            <h2 style={styles.sectionTitle}>Daftar Tugas</h2>
            <div style={styles.inputGroup}>
              <input
                type="text"
                value={todoInput}
                onChange={(e) => setTodoInput(e.target.value)}
                placeholder="Tambah tugas baru..."
                style={styles.input}
                onKeyPress={(e) => e.key === 'Enter' && addTodo()}
              />
              <button onClick={addTodo} style={styles.button}>
                Tambah
              </button>
            </div>
            <div style={styles.list}>
              {todos.map(todo => (
                <div key={todo.id} style={styles.todoItem}>
                  <input
                    type="checkbox"
                    checked={todo.done}
                    onChange={() => toggleTodo(todo.id)}
                    style={styles.checkbox}
                  />
                  <span style={{
                    ...styles.todoText,
                    textDecoration: todo.done ? 'line-through' : 'none',
                    opacity: todo.done ? 0.5 : 1
                  }}>
                    {todo.text}
                  </span>
                  <button onClick={() => deleteTodo(todo.id)} style={styles.deleteBtn}>
                    ❌
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'notes' && (
          <div style={styles.section}>
            <h2 style={styles.sectionTitle}>Catatan</h2>
            <div style={styles.inputGroup}>
              <textarea
                value={noteInput}
                onChange={(e) => setNoteInput(e.target.value)}
                placeholder="Tulis catatan..."
                style={{...styles.input, minHeight: '100px'}}
              />
              <button onClick={addNote} style={styles.button}>
                Simpan Catatan
              </button>
            </div>
            <div style={styles.list}>
              {notes.map(note => (
                <div key={note.id} style={styles.noteItem}>
                  <p style={styles.noteText}>{note.text}</p>
                  <button onClick={() => deleteNote(note.id)} style={styles.deleteBtn}>
                    ❌
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'timer' && (
          <div style={styles.section}>
            <h2 style={styles.sectionTitle}>Timer Pomodoro</h2>
            <div style={styles.timerDisplay}>
              <div style={styles.time}>25:00</div>
              <p style={styles.timerLabel}>Waktu Fokus</p>
            </div>
            <div style={styles.buttonGroup}>
              <button style={styles.button}>Mulai</button>
              <button style={styles.button}>Reset</button>
            </div>
            <p style={styles.timerInfo}>
              Teknik Pomodoro: 25 menit fokus, 5 menit istirahat
            </p>
          </div>
        )}
      </div>

      <footer style={styles.footer}>
        <p>Dibuat dengan ❤️ untuk membantu Anda</p>
      </footer>
    </div>
  );
}

const styles = {
  container: {
    minHeight: '100vh',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    padding: '20px',
    fontFamily: 'Arial, sans-serif',
  },
  header: {
    textAlign: 'center',
    color: 'white',
    marginBottom: '30px',
  },
  title: {
    fontSize: '2.5rem',
    margin: '0 0 10px 0',
  },
  subtitle: {
    fontSize: '1.1rem',
    opacity: 0.9,
  },
  tabs: {
    display: 'flex',
    justifyContent: 'center',
    gap: '10px',
    marginBottom: '30px',
    flexWrap: 'wrap',
  },
  tab: {
    padding: '12px 24px',
    background: 'rgba(255,255,255,0.2)',
    border: 'none',
    borderRadius: '25px',
    color: 'white',
    cursor: 'pointer',
    fontSize: '1rem',
    transition: 'all 0.3s',
  },
  activeTab: {
    background: 'white',
    color: '#667eea',
    fontWeight: 'bold',
  },
  content: {
    maxWidth: '800px',
    margin: '0 auto',
  },
  section: {
    background: 'white',
    borderRadius: '20px',
    padding: '30px',
    boxShadow: '0 10px 30px rgba(0,0,0,0.3)',
  },
  sectionTitle: {
    color: '#667eea',
    marginTop: 0,
  },
  inputGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: '10px',
    marginBottom: '20px',
  },
  input: {
    padding: '12px',
    fontSize: '1rem',
    border: '2px solid #e0e0e0',
    borderRadius: '10px',
    outline: 'none',
    transition: 'border 0.3s',
  },
  button: {
    padding: '12px 24px',
    background: '#667eea',
    color: 'white',
    border: 'none',
    borderRadius: '10px',
    fontSize: '1rem',
    cursor: 'pointer',
    transition: 'background 0.3s',
    fontWeight: 'bold',
  },
  result: {
    marginTop: '20px',
    padding: '15px',
    background: '#f0f7ff',
    borderRadius: '10px',
    fontSize: '1.2rem',
    textAlign: 'center',
  },
  list: {
    display: 'flex',
    flexDirection: 'column',
    gap: '10px',
  },
  todoItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    padding: '12px',
    background: '#f9f9f9',
    borderRadius: '10px',
  },
  checkbox: {
    width: '20px',
    height: '20px',
    cursor: 'pointer',
  },
  todoText: {
    flex: 1,
    fontSize: '1rem',
  },
  deleteBtn: {
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    fontSize: '1rem',
  },
  noteItem: {
    padding: '15px',
    background: '#fff9e6',
    borderRadius: '10px',
    position: 'relative',
  },
  noteText: {
    margin: 0,
    paddingRight: '30px',
    whiteSpace: 'pre-wrap',
  },
  timerDisplay: {
    textAlign: 'center',
    margin: '30px 0',
  },
  time: {
    fontSize: '4rem',
    fontWeight: 'bold',
    color: '#667eea',
  },
  timerLabel: {
    fontSize: '1.2rem',
    color: '#666',
  },
  buttonGroup: {
    display: 'flex',
    justifyContent: 'center',
    gap: '15px',
  },
  timerInfo: {
    textAlign: 'center',
    color: '#666',
    marginTop: '20px',
  },
  footer: {
    textAlign: 'center',
    color: 'white',
    marginTop: '40px',
    opacity: 0.8,
  },
};
