const express = require('express');
const path = require('path');
const app = express();
const port = 3000;

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));
app.set('view engine', 'ejs');

// Sample data
let todos = [
    { id: 1, task: 'Complete project documentation', completed: false, priority: 'high' },
    { id: 2, task: 'Review pull requests', completed: false, priority: 'medium' }
];

// Routes
app.get('/', (req, res) => {
    res.render('index', { todos });
});

app.get('/create', (req, res) => {
    res.render('create');
});

app.post('/create', (req, res) => {
    const { task, priority } = req.body;
    const id = todos.length > 0 ? todos[todos.length - 1].id + 1 : 1;
    todos.push({ id, task, completed: false, priority: priority || 'medium' });
    res.redirect('/');
});

app.get('/edit/:id', (req, res) => {
    const todo = todos.find(t => t.id === parseInt(req.params.id));
    if (todo) {
        res.render('edit', { todo });
    } else {
        res.redirect('/');
    }
});

app.post('/edit/:id', (req, res) => {
    const { task, priority } = req.body;
    const todo = todos.find(t => t.id === parseInt(req.params.id));
    if (todo) {
        todo.task = task;
        todo.priority = priority || todo.priority;
    }
    res.redirect('/');
});

app.post('/toggle/:id', (req, res) => {
    const todo = todos.find(t => t.id === parseInt(req.params.id));
    if (todo) {
        todo.completed = !todo.completed;
    }
    res.redirect('/');
});

app.post('/delete/:id', (req, res) => {
    todos = todos.filter(t => t.id !== parseInt(req.params.id));
    res.redirect('/');
});

// Start server
app.listen(port, () => {
    console.log('\n' + '='.repeat(60));
    console.log('  🚀 TODO LIST APPLICATION STARTED');
    console.log('='.repeat(60));
    console.log(`  📍 Local:   http://localhost:${port}`);
    console.log(`  ⏰ Time:    ${new Date().toLocaleString('en-IN')}`);
    console.log('='.repeat(60) + '\n');
});
module.exports = app;