import { useState, useEffect } from 'react';
import Card from './Card';

function ProjectList() {
    const [projects, setProjects] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [search, setSearch] = useState('');
    const [title, setTitle] = useState('');
    const [tech, setTech] = useState('');
    const [editingId, setEditingId] = useState(null);
    const [editTitle, setEditTitle] = useState('');
    const [editTech, setEditTech] = useState('');

    useEffect(function () {
        fetch('http://localhost:3000/api/projects')
            .then(function (response) { return response.json(); })
            .then(function (data) { setProjects(data); setLoading(false); })
            .catch(function () { setError('Eroare la incarcarea datelor'); setLoading(false); });
    }, []);

    async function handleSubmit() {
        try {
            const response = await fetch('http://localhost:3000/api/projects', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ title, tech }),
            });
            const newProject = await response.json();
            setProjects([...projects, newProject]);
            setTitle('');
            setTech('');
        } catch (err) {
            console.error('Eroare:', err);
        }
    }

    async function handleDelete(id) {
        const confirmat = window.confirm('Sigur doriti sa stergeti acest proiect?');

        if (!confirmat) return;

        try {
            await fetch('http://localhost:3000/api/projects/' + id, {
                method: 'DELETE',
            });
            setProjects(projects.filter(p => p._id !== id));
        } catch (err) {
            console.error('Eroare la stergere:', err);
        }
    }

    async function handleToggle(id, currentDone) {
        try {
            const response = await fetch('http://localhost:3000/api/projects/' + id, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ done: !currentDone }),
            });
            const updatedProject = await response.json();
            setProjects(projects.map(p => p._id === id ? updatedProject : p));
        } catch (err) {
            console.error('Eroare la toggle:', err);
        }
    }

    async function handleSave(id) {
        try {
            const response = await fetch('http://localhost:3000/api/projects/' + id, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ title: editTitle, tech: editTech }),
            });
            const updatedProject = await response.json();
            setProjects(projects.map(p => p._id === id ? updatedProject : p));
            setEditingId(null);
        } catch (err) {
            console.error('Eroare la salvare:', err);
        }
    }


    if (loading) return <p>Se incarca...sper...</p>;
    if (error) return <p>{error}</p>;

    return (
        <div>
            <h3>Proiecte</h3>

            <h4>Adauga proiect nou</h4>
            <input
                type="text" placeholder="Titlu..."
                value={title}
                onChange={function (e) { setTitle(e.target.value); }}
            />
            <input
                type="text" placeholder="Tehnologie..."
                value={tech}
                onChange={function (e) { setTech(e.target.value); }}
            />
            <button onClick={handleSubmit}>Adauga</button>

            <input
                type="text" placeholder="Cauta dupa titlu..."
                value={search}
                onChange={function (e) { setSearch(e.target.value); }}
            />

            {projects.filter(function (p) {
                return p.title.toLowerCase().includes(search.toLowerCase());
            }).map(function (project) {
                return (
                    <div key={project._id}>
                        {editingId === project._id ? (

                            <div>
                                <input
                                    type="text"
                                    value={editTitle}
                                    onChange={function (e) { setEditTitle(e.target.value); }}
                                />
                                <input
                                    type="text"
                                    value={editTech}
                                    onChange={function (e) { setEditTech(e.target.value); }}
                                />
                                <button onClick={() => handleSave(project._id)}>Salveaza</button>
                                <button onClick={() => setEditingId(null)}>Anuleaza</button>
                            </div>
                        ) : (

                            <div>
                                <Card
                                    title={project.title}
                                    tech={project.tech}
                                    done={project.done}
                                />
                                <button style={{ backgroundColor: '#007bff', color: 'white', border: 'none', borderRadius: '4px', padding: '6px 12px', marginRight: '4px', cursor: 'pointer' }}
                                    onClick={() => { setEditingId(project._id); setEditTitle(project.title); setEditTech(project.tech); }}>
                                    Editeaza
                                </button>
                                <button style={{ backgroundColor: '#28a745', color: 'white', border: 'none', borderRadius: '4px', padding: '6px 12px', marginRight: '4px', cursor: 'pointer' }}
                                    onClick={() => handleToggle(project._id, project.done)}>
                                    {project.done ? 'Marcheaza nefinalizat' : 'Marcheaza finalizat'}
                                </button>

                                <button style={{ backgroundColor: '#dc3545', color: 'white', border: 'none', borderRadius: '4px', padding: '6px 12px', cursor: 'pointer' }}
                                    onClick={() => handleDelete(project._id)}>
                                    Sterge
                                </button>
                            </div>
                        )}
                    </div>
                );
            })}

            <div>
                <p>Total proiecte: {projects.length}</p>
                <p>Finalizate: {projects.filter(p => p.done).length}</p>
                <p>In lucru: {projects.filter(p => !p.done).length}</p>
            </div>
        </div>
    );
}

export default ProjectList;