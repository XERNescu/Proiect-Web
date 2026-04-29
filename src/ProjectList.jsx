import { useState, useEffect } from 'react';
import Card from './Card';

function ProjectList() {
    const [projects, setProjects] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [search, setSearch] = useState('');

    useEffect(function () {
        fetch('/data/projects.json')
            .then(function (response) {
                return response.json();
            })
            .then(function (data) {
                setProjects(data.projects);
                setLoading(false);
            })
            .catch(function () {
                setError('Eroare la incarcarea datelor');
                setLoading(false);
            });
    }, []);

    if (loading) return <p>Se incarca...</p>;
    if (error) return <p>{error}</p>;

    return (
        <div>
            <h3>Proiecte</h3>
            <input
                type="text"
                placeholder="Cauta dupa titlu..."
                value={search}
                onChange={function (e) { setSearch(e.target.value); }}
            />
            {projects.filter(function (p) {
                return p.title.toLowerCase().includes(search.toLowerCase());
            }).map(function (project) {
                return (
                    <Card
                        key={project.id}
                        title={project.title}
                        tech={project.tech}
                        done={project.done}
                    />
                );
            })}

            {/* Exercițiul 4: Statistici */}
            <div>
                <p>Total proiecte: {projects.length}</p>
                <p>Finalizate: {projects.filter(p => p.done).length}</p>
                <p>In lucru: {projects.filter(p => !p.done).length}</p>
            </div>
        </div>
    );
}

export default ProjectList;