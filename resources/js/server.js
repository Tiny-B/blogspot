const express = require('express');
const cors = require('cors');
const { Sequelize, DataTypes } = require('sequelize');
require('dotenv').config;

const app = express();
const port = 3001;

app.use(cors()); // enable CORS for front‑end
app.use(express.json());

// Setup Sequelize with MySQL database
const sequelize = new Sequelize(
	process.env.DB_NAME,
	process.env.DB_USER,
	process.env.DB_PASS,
	{
		host: process.env.DB_HOST,
		dialect: process.env.DB_DIALECT,
		port: process.env.DB_PORT,
	}
);

// Define Post model
const Blog = sequelize.define(
	'Blog',
	{
		id: {
			type: DataTypes.TEXT,
			allowNull: false,
			primaryKey: true,
			autoIncrement: true,
		},
		date: {
			type: DataTypes.TEXT,
			allowNull: false,
		},
		category: {
			type: DataTypes.TEXT,
			allowNull: false,
		},
		title: {
			type: DataTypes.TEXT,
			allowNull: false,
		},
		content: {
			type: DataTypes.TEXT,
			allowNull: false,
		},
		author: {
			type: DataTypes.TEXT,
			allowNull: false,
		},
	},
	{
		timestamps: false,
	}
);

// Sync database
sequelize
	.sync()
	.then(() => console.log('Database & tables created!'))
	.catch(err => console.error('Database sync error:', err));

app.get('/blogs', async (req, res) => {
	try {
		const blogs = await Blog.findAll();
		res.json(blogs);
	} catch (error) {
		res.status(500).json({ error: 'Error retrieving blogs' });
	}
});

app.post('/blogs', async (req, res) => {
	try {
		const { category, title, content, author } = req.body;
		date = new Date().toUTCString();
		const blog = await Blog.create({ date, category, title, content, author });
		res.status(201).json(blog);
	} catch (error) {
		res.status(500).json({ error: 'Error posting blog' });
	}
});

app.put('/blogs/:id', async (req, res) => {
	try {
		const { category, title, content, author } = req.body;
		const editedBlog = await Blog.update(
			{ category, title, content, author },
			{ where: { id: req.params.id } }
		);
		res.status(201).json(editedBlog);
	} catch (error) {
		res.status(500).json({ error: 'Error editing blog' });
	}
});

app.delete('/blogs/:id', async (req, res) => {
	try {
		const deletedBlog = await Blog.destroy({ where: { id: req.params.id } });
		res.status(201).json(deletedBlog);
	} catch (error) {
		res.status(500).json({ error: 'Error deleting blog' });
	}
});

// // catch routes not coded
// app.all('*', (req, res) => {
// 	res.status(404).send('Route not found');
// });

app.listen(port, () => {
	console.log(`Server listening on http://localhost:${port}`);
});

// sudo mysql -u <username> -p -h <host>
