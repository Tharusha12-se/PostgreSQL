import express from 'express'
import { PrismaClient } from '@prisma/client'

const app = express()
const prisma = new PrismaClient()
const PORT = 3000;

app.use(express.json());

// create a new post
// Create a new post

app.post('/posts', async (req, res) => {
    const { title, content } = req.body;
    try {
        const post = await prisma.post.create({
            data: {
                title,
                content
            }
        });
        res.status(201).json(post);
    } catch (error) {
        res.status(500).json({ error: 'Failed to create post' });
    }
});

// Get all posts
app.get('/posts', async (req, res) => {
    try {
        const posts = await prisma.post.findMany();
        res.status(200).json(posts);
    } catch (error) {
        res.status(500).json({ error: 'Failed to retrieve posts' });
    }
});

app.listen(PORT, () => {
    console.log("Server is running on http://localhost:${PORT}");
});
