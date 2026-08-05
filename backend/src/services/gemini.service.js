import { GoogleGenAI } from '@google/genai';

let ai = null;

/**
 * Initialize Gemini AI client.
 * Must be called after environment variables are loaded.
 */
export const initializeGemini = () => {
  const apiKey = process.env.GEMINI_API_KEY;

  if (!apiKey) {
    throw new Error('GEMINI_API_KEY is not set in environment variables.');
  }

  ai = new GoogleGenAI({ apiKey });
  return ai;
};

/**
 * Get the Gemini AI instance.
 */
export const getGeminiInstance = () => {
  if (!ai) {
    throw new Error('Gemini AI is not initialized. Call initializeGemini() first.');
  }
  return ai;
};

/**
 * Get the generative model with configuration.
 */
export const getGeminiModel = (modelName = 'gemini-3.5-flash') => {
  return modelName;
};

/**
 * Stream response from Gemini.
 */
export const streamGeminiResponse = async (model, contents, systemInstruction, onChunk, onComplete, onError) => {
  try {
    console.log('📤 Sending to Gemini API, contents type:', typeof contents, Array.isArray(contents) ? 'array' : 'not array');
    console.log('📤 Contents length:', contents.length);
    if (contents.length > 0) {
      console.log('📤 First item:', JSON.stringify(contents[0], null, 2));
    }
    
    const genAI = getGeminiInstance();

    // Configure the request with system instruction if provided
    const config = {
      ...(systemInstruction && { systemInstruction }),
    };

    // generateContentStream returns an AsyncGenerator directly
    const stream = await genAI.models.generateContentStream({
      model,
      contents,
      config,
    });

    for await (const chunk of stream) {
      const chunkText = chunk.text;

      if (onChunk && chunkText) {
        onChunk(chunkText);
      }
    }

    if (onComplete) {
      await onComplete();
    }
  } catch (error) {
    if (onError) {
      onError(error);
    } else {
      throw error;
    }
  }
};

/**
 * Get non-streaming response from Gemini.
 */
export const getGeminiResponse = async (model, contents, systemInstruction) => {
  try {
    const genAI = getGeminiInstance();

    const config = {
      ...(systemInstruction && { systemInstruction }),
    };

    const result = await genAI.models.generateContent({
      model,
      contents,
      config,
    });
    
    return result.text;
  } catch (error) {
    throw new Error(`Gemini API error: ${error.message}`);
  }
};
