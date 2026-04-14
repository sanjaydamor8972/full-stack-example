import express from 'express';

const app = express();

const jokes = [
    { id: 1, joke: "Why don’t programmers like nature? Too many bugs." },
    { id: 2, joke: "Why do Java developers wear glasses? Because they don’t see sharp." },
    { id: 3, joke: "How many programmers does it take to change a light bulb? None. It’s a hardware problem." },
    { id: 4, joke: "Why did the developer go broke? Because he used up all his cache." },
    { id: 5, joke: "Why do programmers prefer dark mode? Because light attracts bugs." }
];

app.get('/', (req, res) => {
    res.send('Server is ready');
});

app.get('/api/jokes', (req, res) => {
    res.json(jokes);
});

app.get('/api/joke', (req, res) => {
    const random = jokes[Math.floor(Math.random() * jokes.length)];
    res.json(random);
});

const port = 3000;

app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});