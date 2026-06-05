import express from 'express';
import fs from 'fs';

const app = express();

app.use(express.static('Publicc'));
app.use(express.json());

function readdata() {
    try {
        const data = fs.readFileSync('./db.json', 'utf-8');
        return JSON.parse(data);
    } catch (err) {
        console.error(err);
    }
}

app.get('/', (req, res) => {
    res.sendFile(process.cwd() + '/Publicc/index.html');
});

app.get('/books', (req, res) => {

    const data = readdata();

    res.json({
        books: data.books
    });

});

app.post('/login', (req, res) => {

    const { usuario, password } = req.body;

    const data = readdata();

    const user = data.users.find(
        u => u.usuario === usuario &&
             u.password === password
    );

    if (user) {

        res.json({
            success: true,
            mensaje: 'Login correcto'
        });

    } else {

        res.status(401).json({
            success: false,
            mensaje: 'Usuario o contraseña incorrectos'
        });

    }

});

app.listen(3000, () => {
    console.log('Servidor iniciado en puerto 3000');
});