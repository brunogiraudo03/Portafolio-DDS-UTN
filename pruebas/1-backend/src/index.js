import app from './app.js';
const PORT = 4001;

app.get('/', (req, res) => {
    const htmlResponse = `
        <html>
            <head>
                <title>Backend</title>
            </head>
            <body>
                <h1>para probar la API</h1>
            </body>
        </html>`;
        res.send(htmlResponse);
    });
    
app.listen(PORT, () => {
    console.log(`Server is running on: http://localhost:${PORT}`);
});
