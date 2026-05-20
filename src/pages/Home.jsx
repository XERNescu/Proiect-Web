import { useState, useEffect } from 'react';

function Home() {
    const [stats, setStats] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(function () {
        fetch('http://localhost:3000/api/stats')
            .then(function (response) { return response.json(); })
            .then(function (data) {
                setStats(data);
                setLoading(false);
            })
            .catch(function () {
                setLoading(false);
            });
    }, []);

    if (loading) return <p>Se încarcă...</p>;
    if (!stats) return <p>Eroare la încărcarea statisticilor.</p>;

    return (
        <div>
            <h2>Home</h2>
            <p>Bine ai venit pe dashboard-ul meu!</p>
            <h3>Statistici proiecte</h3>
            <p>Total proiecte: {stats.total}</p>
            <p>Finalizate: {stats.done}</p>
            <p>În lucru: {stats.inProgress}</p>
        </div>
    );
}

export default Home;