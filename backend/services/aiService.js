const Groq = require('groq-sdk');

// Initialize Groq client
const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY || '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'
});

/**
 * Generate AI summary for completed tasks
 * @param {Array} completedTasks - Array of completed task objects
 * @returns {Promise<string>} AI-generated summary
 */
const generateTaskSummary = async (completedTasks) => {
  try {
    if (!completedTasks || completedTasks.length === 0) {
      return "No tasks were completed today. Keep up the great work and stay productive!";
    }

    // Format tasks for the prompt
    const taskList = completedTasks.map((task, index) => {
      const priority = task.priority ? ` (${task.priority} priority)` : '';
      const dueDate = task.dueDate ? ` - Due: ${new Date(task.dueDate).toLocaleDateString()}` : '';
      return `${index + 1}. ${task.title}${priority}${dueDate}`;
    }).join('\n');

    const prompt = `Summarize the following tasks I completed today in a positive, encouraging tone. Make it personal and motivational. Keep it concise (2-3 sentences):

Tasks completed today:
${taskList}

Please provide a brief, encouraging summary of today's accomplishments.`;

    const completion = await groq.chat.completions.create({
      messages: [
        {
          role: "user",
          content: prompt
        }
      ],
      model: "llama3-8b-8192", // Using Llama 3 model via Groq
      temperature: 0.7,
      max_tokens: 200,
      top_p: 1,
      stream: false
    });

    return completion.choices[0]?.message?.content || "Great job completing your tasks today!";
  } catch (error) {
    console.error('Error generating AI summary:', error);
    
    // Fallback summary if AI service fails
    const taskCount = completedTasks.length;
    if (taskCount === 1) {
      return `Excellent work! You completed 1 task today: "${completedTasks[0].title}". Every step forward counts!`;
    } else {
      return `Fantastic productivity! You completed ${taskCount} tasks today. Your dedication to getting things done is impressive!`;
    }
  }
};

/**
 * Generate motivational message for the day
 * @returns {Promise<string>} Motivational message
 */
const generateMotivationalMessage = async () => {
  try {
    const prompt = "Generate a short, positive motivational message for someone who just completed their daily tasks. Keep it encouraging and under 50 words.";

    const completion = await groq.chat.completions.create({
      messages: [
        {
          role: "user",
          content: prompt
        }
      ],
      model: "llama3-8b-8192",
      temperature: 0.8,
      max_tokens: 100,
      top_p: 1,
      stream: false
    });

    return completion.choices[0]?.message?.content || "You're doing amazing! Keep up the great work!";
  } catch (error) {
    console.error('Error generating motivational message:', error);
    return "You're doing amazing! Keep up the great work!";
  }
};

module.exports = {
  generateTaskSummary,
  generateMotivationalMessage
};


