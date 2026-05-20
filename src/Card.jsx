function Card({ title, tech, done }) {
    const cardStyle = {
        border: '1px solid #ccc',
        borderRadius: '8px',
        padding: '12px',
        marginBottom: '8px',
        boxShadow: '2px 2px 6px rgba(0,0,0,0.1)',
        backgroundColor: done ? '#d4edda' : '#fff3cd', // verde deschis sau galben
        transition: 'transform 0.2s',
    };

    return (
        <div style={cardStyle}>
            <h4 style={{ margin: '0 0 4px 0' }}>{title}</h4>
            <p style={{ margin: 0, color: '#555' }}>{tech}</p>
            <p style={{ margin: '4px 0 0 0', fontWeight: 'bold', color: done ? 'green' : 'orange' }}>
                {done ? '✅ Finalizat' : '🔧 În lucru'}
            </p>
        </div>
    );
}

export default Card;