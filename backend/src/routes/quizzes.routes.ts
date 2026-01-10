import { Router } from 'express';
import { prisma } from '../app';

const router = Router();

// POST /quizzes
router.post('/', async (req, res) => {
  try {
    const { title, questions } = req.body;
    if (!title || !questions || questions.length === 0) {
      return res.status(400).json({ error: 'Title and at least one question are required' });
    }

    const quiz = await prisma.quiz.create({
      data: {
        title,
        questions: {
          create: questions.map((q: any) => ({
            type: q.type,
            text: q.text,
            options: q.options ? JSON.stringify(q.options) : null,
          })),
        },
      },
    });
    res.status(201).json(quiz);
  } catch (error) {
    res.status(400).json({ error: 'Failed to create quiz' });
  }
});

// GET /quizzes
router.get('/', async (req, res) => {
  try {
    const quizzes = await prisma.quiz.findMany({
      include: { _count: { select: { questions: true } } }
    });
    res.json(quizzes.map(q => ({
      id: q.id,
      title: q.title,
      questionCount: q._count.questions
    })));
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch quiz list' });
  }
});

// GET /quizzes/:id
router.get('/:id', async (req, res) => {
  try {
    const quiz = await prisma.quiz.findUnique({
      where: { id: Number(req.params.id) },
      include: { questions: true }
    });
    if (!quiz) return res.status(404).json({ error: 'Quiz not found' });

    res.json({
      ...quiz,
      questions: quiz.questions.map(q => ({
        ...q,
        options: q.options ? JSON.parse(q.options) : []
      }))
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch quiz details' });
  }
});

// DELETE /quizzes/:id
router.delete('/:id', async (req, res) => {
  try {
    await prisma.quiz.delete({ where: { id: Number(req.params.id) } });
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete quiz' });
  }
});

export default router;