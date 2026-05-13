import { useState, useEffect } from 'react';
import Card from './Card';

function ProjectList() {
    const [projects, setProjects] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [search, setSearch] = useState('');
    const [title, setTitle] = useState('');
    const [tech, setTech] = useState('');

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
        try {
            await fetch('http://localhost:3000/api/projects/' + id, {
                method: 'DELETE',
            });
            setProjects(projects.filter(p => p._id !== id)); 
        } catch (err) {
            console.error('Eroare la stergere:', err);
        }
    }

    
if (loading) return <p>Se incarca...</p>;
    if (error) return <p>{error}</p>;

    return (
        <div>
            <h3>Proiecte</h3>

            <h4>Adaugă proiect nou</h4>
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
            <button onClick={handleSubmit}>Adaugă</button>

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
                        <Card
                            title={project.title}
                            tech={project.tech}
                            done={project.done}
                        />
                        <button onClick={() => handleDelete(project._id)}>
                            Șterge
                        </button>
                    </
div>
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