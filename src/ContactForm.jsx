import { useState } from 'react';
function ContactForm() {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [message, setMessage] = useState('');
    const [feedback, setFeedback] = useState('');

    function handleAdd() {
        if (name.trim() === '' || email.trim() === '' || message.trim() === '') { setFeedback('Completeaza toate campurile!'); } else {
            setFeedback('Multumim, ' + name + '!')
        }

    }

    return (
        <div>
            <h3>Contact Form</h3>

            <p>name</p>
            <input
                value={name}
                onChange={(e) => setName(e.target.value)}
            />

            <p>e-mail</p>
            <input
                value={email}
                onChange={(e) => setEmail(e.target.value)}
            />
            <p>message</p>
            <textarea value={message}
                onChange={(e) => setMessage(e.target.value)} />
            <br></br>
            <button onClick={handleAdd}>Submit</button>

            <p>{feedback}</p>
        </div >
    );
}
export default ContactForm;