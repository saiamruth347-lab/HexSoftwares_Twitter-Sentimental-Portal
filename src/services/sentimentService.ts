// Using the 'sentiment' package for sentiment analysis
const Sentiment = require('sentiment');
const sentiment = new Sentiment();

interface SentimentResult {
  label: 'POSITIVE' | 'NEGATIVE' | 'NEUTRAL';
  score: number;
}

export const analyzeSentiment = async (text: string): Promise<SentimentResult> => {
  try {
    // Analyze sentiment
    const result = sentiment.analyze(text);
    
    // Determine the sentiment label
    let label: 'POSITIVE' | 'NEGATIVE' | 'NEUTRAL' = 'NEUTRAL';
    
    if (result.score > 0) {
      label = 'POSITIVE';
    } else if (result.score < 0) {
      label = 'NEGATIVE';
    }
    
    // Convert score to 0-1 range (sentiment gives -5 to 5)
    const normalizedScore = (result.score + 5) / 10; // Convert from [-5,5] to [0,1]
    const roundedScore = Math.round(normalizedScore * 100) / 100; // Round to 2 decimal places
    
    return {
      label,
      score: Math.max(0, Math.min(1, roundedScore)) // Ensure score is between 0 and 1
    };
  } catch (error: unknown) {
    console.error('Error in analyzeSentiment:', error);
    const errorMessage = error instanceof Error ? error.message : 'Unknown error occurred';
    throw new Error(`Failed to analyze sentiment: ${errorMessage}`);
  }
};
