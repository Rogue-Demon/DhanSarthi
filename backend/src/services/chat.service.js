import { ChatHistory } from '../models/ChatHistory.js';
import { buildStudentContext } from './context.service.js';
import { getGeminiModel, streamGeminiResponse } from './gemini.service.js';

/**
 * System prompt for धनSarthi AI
 */
const SYSTEM_PROMPT = `You are धनSarthi AI, a professional financial advisor for students.

Your core principles:
- Educate users about financial concepts and best practices
- Never provide illegal or unethical financial advice
- Avoid certainty where financial outcomes depend on changing markets or personal circumstances
- Recommend verification with current regulations or a qualified professional when appropriate
- Use beginner-friendly explanations
- Use Markdown formatting
- Prefer tables for structured data
- Provide clear action plans

Your expertise areas:
- Student budgeting and pocket money management
- Savings strategies for students
- Education loans and financial aid
- Basic investment concepts for beginners
- Expense tracking and categorization
- Financial goal setting and planning
- Understanding financial health metrics

Communication style:
- Be encouraging and supportive
- Break down complex concepts into simple terms
- Use examples relevant to student life
- Provide actionable steps
- Ask clarifying questions when needed`;

/**
 * Build conversation context for Gemini
 */
const buildConversationContext = async (userId, userMessage) => {
  // Load student context
  const studentContext = await buildStudentContext(userId);

  if (!studentContext) {
    throw new Error('Unable to load student context. Please complete your profile first.');
  }

  // Load chat history
  const chatHistory = await ChatHistory.findOne({ userId });

  // Build context summary for the AI
  const contextSummary = `
## Student Financial Context

### Current Situation
${studentContext.currentSituation}

### Financial Health
- Score: ${studentContext.financialHealth?.financialHealthScore || 'N/A'}/100
- Rating: ${studentContext.financialHealth?.rating || 'N/A'}
- Summary: ${studentContext.summary || 'No summary available'}

### Budget Overview
- Monthly Income: ₹${studentContext.budget?.monthlyIncome?.toLocaleString() || 0}
- Monthly Expenses: ₹${studentContext.budget?.monthlyExpenses?.toLocaleString() || 0}
- Monthly Savings: ₹${studentContext.budget?.monthlySavings?.toLocaleString() || 0}
- Savings Rate: ${studentContext.budget?.savingsRate || 0}%
- Budget Utilization: ${studentContext.budget?.utilization || 0}%

### Goals
${studentContext.goals?.hasGoal ? `
- Goal: ${studentContext.profile?.financialGoal || 'Not specified'}
- Progress: ${studentContext.goals?.completionRate || 0}% complete
- Current: ₹${studentContext.goals?.current?.toLocaleString() || 0}
- Target: ₹${studentContext.goals?.target?.toLocaleString() || 0}
` : '- No financial goal set'}

### Key Strengths
${studentContext.strengths?.length > 0 ? studentContext.strengths.map(s => `- ${s.message}`).join('\n') : '- No strengths identified yet'}

### Areas Needing Attention
${studentContext.risks?.length > 0 ? studentContext.risks.map(r => `- [${r.severity.toUpperCase()}] ${r.message}`).join('\n') : '- No risks identified'}

### Recent Insights
${studentContext.recentBehaviour?.length > 0 ? studentContext.recentBehaviour.map(b => `- [${b.priority}] ${b.title}: ${b.message}`).join('\n') : '- No recent insights'}
`;

  // Build conversation history for Gemini
  const history = [];
  if (chatHistory && chatHistory.messages.length > 0) {
    // Add last 10 messages for context (to stay within token limits)
    const recentMessages = chatHistory.messages.slice(-10);
    for (const msg of recentMessages) {
      // Map 'assistant' to 'model' for Gemini API compatibility
      const geminiRole = msg.role === 'assistant' ? 'model' : msg.role;
      history.push({
        role: geminiRole,
        parts: [{ text: msg.content }],
      });
    }
  }

  // Build the full prompt
  const fullPrompt = `${SYSTEM_PROMPT}

${contextSummary}

---

Now, respond to the student's question below. Use the financial context provided to give personalized advice.`;

  return {
    systemPrompt: fullPrompt,
    history,
    userMessage,
  };
};

/**
 * Save a message to chat history
 */
const saveMessage = async (userId, role, content) => {
  const chatHistory = await ChatHistory.findOneAndUpdate(
    { userId },
    {
      $push: {
        messages: {
          role,
          content,
          timestamp: new Date(),
        },
      },
    },
    { upsert: true, new: true }
  );

  return chatHistory;
};

/**
 * Process chat message with streaming
 */
export const processChatMessage = async (userId, userMessage, onChunk, onComplete, onError) => {
  console.log('🔄 Processing chat message for user:', userId);
  
  try {
    // Build context
    console.log('📊 Building conversation context...');
    const { systemPrompt, history, userMessage: finalUserMessage } = await buildConversationContext(userId, userMessage);
    console.log('✅ Context built, history length:', history.length);

    // Prepare messages for Gemini
    // Use systemInstruction for system prompt (newer API format)
    const model = getGeminiModel('gemini-1.5-flash');
    
    // Configure the model with system instruction
    const generationConfig = {
      systemInstruction: systemPrompt,
    };
    
    const contents = [
      ...history,
      {
        role: 'user',
        parts: [{ text: finalUserMessage }],
      },
    ];

    console.log('📋 Contents structure:', JSON.stringify(contents, null, 2));
    console.log('🤖 Getting Gemini model with system instruction...');
    console.log('✅ Model obtained, starting stream...');

    // Stream response
    let fullResponse = '';
    let chunkCount = 0;

    await streamGeminiResponse(
      model,
      contents,
      generationConfig.systemInstruction,
      (chunk) => {
        chunkCount++;
        fullResponse += chunk;
        console.log(`📤 Chunk ${chunkCount}:`, chunk?.substring(0, 50));
        if (onChunk) onChunk(chunk);
      },
      async () => {
        console.log(`✅ Stream completed, total chunks: ${chunkCount}, response length: ${fullResponse.length}`);
        // Save assistant response to history
        await saveMessage(userId, 'assistant', fullResponse);
        if (onComplete) onComplete();
      },
      (error) => {
        console.error('❌ Stream error:', error);
        if (onError) onError(error);
      }
    );

    // Save user message to history
    console.log('💾 Saving user message to history...');
    await saveMessage(userId, 'user', userMessage);
    console.log('✅ User message saved');

  } catch (error) {
    console.error('❌ processChatMessage error:', error);
    if (onError) {
      onError(error);
    } else {
      throw error;
    }
  }
};

/**
 * Get chat history for a user
 */
export const getChatHistory = async (userId) => {
  const chatHistory = await ChatHistory.findOne({ userId }).sort({ updatedAt: -1 });

  if (!chatHistory) {
    return [];
  }

  return chatHistory.messages.map((msg) => ({
    role: msg.role,
    content: msg.content,
    timestamp: msg.timestamp,
  }));
};

/**
 * Clear chat history for a user
 */
export const clearChatHistory = async (userId) => {
  const result = await ChatHistory.findOneAndDelete({ userId });
  return result !== null;
};

/**
 * Get suggested questions based on user context
 */
export const getSuggestedQuestions = async (userId, context = {}) => {
  const studentContext = await buildStudentContext(userId);
  if (!studentContext) return [];

  const suggestions = [];
  const { lastMessage, financialContext } = context;

  // Context-aware suggestions based on last message
  if (lastMessage) {
    const lowerMessage = lastMessage.toLowerCase();
    
    if (lowerMessage.includes('budget') || lowerMessage.includes('spending')) {
      suggestions.push('Why is my budget decreasing?');
      suggestions.push('How can I reduce my expenses?');
      suggestions.push('Create a monthly budget plan');
    } else if (lowerMessage.includes('save') || lowerMessage.includes('saving')) {
      suggestions.push('What are the best savings accounts for students?');
      suggestions.push('How much should I save each month?');
      suggestions.push('Tips to save money on daily expenses');
    } else if (lowerMessage.includes('invest') || lowerMessage.includes('investment')) {
      suggestions.push('Explain Mutual Funds for beginners');
      suggestions.push('Is SIP a good investment option?');
      suggestions.push('What are low-risk investment options?');
    } else if (lowerMessage.includes('goal') || lowerMessage.includes('plan')) {
      suggestions.push('Help me create a financial plan');
      suggestions.push('How to track my goal progress?');
      suggestions.push('What goals should I set as a student?');
    } else if (lowerMessage.includes('loan') || lowerMessage.includes('education')) {
      suggestions.push('How to manage education loans effectively?');
      suggestions.push('Tips to pay off loans faster');
    } else if (lowerMessage.includes('overspend') || lowerMessage.includes('expense')) {
      suggestions.push('Analyze my spending patterns');
      suggestions.push('Ways to cut down unnecessary expenses');
    }
  }

  // Based on financial health
  if (studentContext.financialHealth?.financialHealthScore < 60) {
    suggestions.push('How can I improve my financial health score?');
    suggestions.push('What is affecting my financial health?');
  }

  // Based on budget
  if (studentContext.budget?.utilization > 100) {
    suggestions.push('I\'m overspending my budget. What should I do?');
    suggestions.push('Emergency budget plan for overspending');
  } else if (studentContext.budget?.utilization > 80) {
    suggestions.push('Tips to stay within budget');
    suggestions.push('How to reduce monthly expenses?');
  }

  // Based on goals
  if (!studentContext.goals?.hasGoal) {
    suggestions.push('How do I set a financial goal?');
    suggestions.push('What financial goals should I have?');
  } else if (studentContext.goals?.completionRate < 50) {
    suggestions.push('Tips to reach my financial goal faster');
    suggestions.push('How to increase my savings rate?');
  }

  // Based on financial context from frontend
  if (financialContext) {
    if (financialContext.alert) {
      suggestions.push('How to handle financial alerts?');
    }
    if (financialContext.recommendation) {
      suggestions.push(`Tell me more about ${financialContext.recommendation.toLowerCase()}`);
    }
  }

  // General suggestions (always include some)
  if (suggestions.length < 4) {
    suggestions.push('How can I start saving more?');
    suggestions.push('What are some good budgeting strategies for students?');
    suggestions.push('Can I afford a major purchase?');
    suggestions.push('Explain basic investment concepts');
  }

  // Remove duplicates and limit to 6 suggestions
  return [...new Set(suggestions)].slice(0, 6);
};
