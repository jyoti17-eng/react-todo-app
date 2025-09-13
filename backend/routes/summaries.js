const express = require('express');
const { body, validationResult } = require('express-validator');
const Summary = require('../models/Summary');
const Todo = require('../models/Todo');
const auth = require('../middleware/auth');
const { generateTaskSummary, generateMotivationalMessage } = require('../services/aiService');

const router = express.Router();

// @route   GET /api/summaries/debug
// @desc    Debug endpoint to see completed tasks
// @access  Private
router.get('/debug', auth, async (req, res) => {
  try {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    const allCompletedTasks = await Todo.find({
      user: req.user._id,
      completed: true
    }).select('title description priority dueDate updatedAt createdAt completedAt');

    res.json({
      success: true,
      data: {
        today: today,
        tomorrow: tomorrow,
        allCompletedTasks: allCompletedTasks,
        currentTime: new Date()
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: 'Debug failed'
    });
  }
});

// @route   POST /api/summaries/generate
// @desc    Generate AI summary for today's completed tasks
// @access  Private
router.post('/generate', auth, async (req, res) => {
  try {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    // Get today's completed tasks (tasks that were marked as completed today)
    // First, let's get all completed tasks and check if they were completed today
    const allCompletedTasks = await Todo.find({
      user: req.user._id,
      completed: true
    }).select('title description priority dueDate updatedAt createdAt completedAt');

    // Filter tasks that were completed today (more lenient approach)
    const completedTasks = allCompletedTasks.filter(task => {
      const completionDate = task.completedAt || task.updatedAt;
      const taskDate = new Date(completionDate);
      const todayDate = new Date();
      
      // Check if the task was completed today (same day, any time)
      return taskDate.toDateString() === todayDate.toDateString();
    });

    // Check if summary already exists for today
    const existingSummary = await Summary.findOne({
      user: req.user._id,
      date: {
        $gte: today,
        $lt: tomorrow
      }
    });

    if (existingSummary) {
      return res.json({
        success: true,
        message: 'Summary already exists for today',
        data: {
          summary: existingSummary,
          isNew: false
        }
      });
    }

    // Generate AI summary
    const aiSummary = await generateTaskSummary(completedTasks);
    const motivationalMessage = await generateMotivationalMessage();

    // Create new summary
    const summary = new Summary({
      user: req.user._id,
      date: today,
      completedTasks: completedTasks.map(task => ({
        title: task.title,
        description: task.description,
        priority: task.priority,
        dueDate: task.dueDate,
        completedAt: task.completedAt || task.updatedAt
      })),
      aiSummary: aiSummary,
      taskCount: completedTasks.length
    });

    await summary.save();

    res.json({
      success: true,
      message: 'Summary generated successfully',
      data: {
        summary: summary,
        motivationalMessage: motivationalMessage,
        isNew: true
      }
    });
  } catch (error) {
    console.error('Generate summary error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to generate summary'
    });
  }
});

// @route   GET /api/summaries
// @desc    Get all summaries for authenticated user
// @access  Private
router.get('/', auth, async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    const summaries = await Summary.find({ user: req.user._id })
      .sort({ date: -1 })
      .skip(skip)
      .limit(limit)
      .populate('user', 'name email');

    const total = await Summary.countDocuments({ user: req.user._id });

    res.json({
      success: true,
      data: {
        summaries,
        pagination: {
          current: page,
          pages: Math.ceil(total / limit),
          total
        }
      }
    });
  } catch (error) {
    console.error('Get summaries error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch summaries'
    });
  }
});

// @route   GET /api/summaries/today
// @desc    Get today's summary if it exists
// @access  Private
router.get('/today', auth, async (req, res) => {
  try {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    const summary = await Summary.findOne({
      user: req.user._id,
      date: {
        $gte: today,
        $lt: tomorrow
      }
    });

    if (!summary) {
      return res.json({
        success: true,
        data: { summary: null }
      });
    }

    res.json({
      success: true,
      data: { summary }
    });
  } catch (error) {
    console.error('Get today summary error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch today\'s summary'
    });
  }
});

// @route   GET /api/summaries/:id
// @desc    Get specific summary by ID
// @access  Private
router.get('/:id', auth, async (req, res) => {
  try {
    const summary = await Summary.findOne({
      _id: req.params.id,
      user: req.user._id
    });

    if (!summary) {
      return res.status(404).json({
        success: false,
        error: 'Summary not found'
      });
    }

    res.json({
      success: true,
      data: { summary }
    });
  } catch (error) {
    console.error('Get summary error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch summary'
    });
  }
});

// @route   DELETE /api/summaries/:id
// @desc    Delete a summary
// @access  Private
router.delete('/:id', auth, async (req, res) => {
  try {
    const summary = await Summary.findOneAndDelete({
      _id: req.params.id,
      user: req.user._id
    });

    if (!summary) {
      return res.status(404).json({
        success: false,
        error: 'Summary not found'
      });
    }

    res.json({
      success: true,
      message: 'Summary deleted successfully'
    });
  } catch (error) {
    console.error('Delete summary error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to delete summary'
    });
  }
});

module.exports = router;
