import { Router } from 'express';
import { analyzeSentiment } from '../services/sentimentService';

const router = Router();

// Analyze sentiment of a single text
router.post('/analyze', async (req, res) => {
  try {
    const { text } = req.body;

    // Validate input
    if (!text || typeof text !== 'string') {
      return res.status(400).json({ 
        success: false,
        error: 'Text is required and must be a string' 
      });
    }

    if (text.trim().length === 0) {
      return res.status(400).json({
        success: false,
        error: 'Text cannot be empty'
      });
    }

    // Validate input length
    if (text.length > 1000) {
      return res.status(400).json({
        success: false,
        error: 'Text is too long. Maximum 1000 characters allowed.'
      });
    }

    console.log('Analyzing sentiment for text:', text.substring(0, 50) + (text.length > 50 ? '...' : ''));
    
    try {
      const result = await analyzeSentiment(text);
      console.log('Analysis result:', result);
      
      // Send the response
      res.json({
        success: true,
        data: {
          sentiment: result.label.toLowerCase(),
          score: result.score
        }
      });
    } catch (error) {
      console.error('Error in sentiment analysis:', error);
      throw error; // Let the error handling middleware catch this
    }
    
  } catch (error: unknown) {
    console.error('Error in sentiment analysis endpoint:', error);
    
    // Handle different types of errors
    const errorMessage = error instanceof Error ? error.message : 'An unknown error occurred';
    const statusCode = errorMessage.includes('API key') ? 401 : 500;
    
    // More detailed error logging
    console.error('Error details:', {
      message: errorMessage,
      statusCode,
      timestamp: new Date().toISOString()
    });
    
    res.status(statusCode).json({ 
      success: false,
      error: 'Failed to analyze sentiment',
      details: errorMessage,
      timestamp: new Date().toISOString()
    });
  }
});

export default router;
