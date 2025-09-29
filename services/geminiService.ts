import { GoogleGenAI, Type } from "@google/genai";
import { GRID_SIZE } from "../constants";
import { BingoSquareData } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY! });

const BINGO_SQUARE_COUNT = GRID_SIZE * GRID_SIZE; // 9 for a 3x3 grid

export const geminiService = {
  generateBingoCard: async (sport: string, matchName: string): Promise<BingoSquareData[]> => {
    let prompt = `
      Generate a list of ${BINGO_SQUARE_COUNT} diverse and engaging bingo card topics for a live ${sport} match: ${matchName}.
      The topics should be specific, verifiable events that can happen during the game.
      Include a mix of common, uncommon, and rare events.
      Assign a dollar value from 1 (very common) to 9 (very rare) for each topic, reflecting its probability.
      Topics should be concise and fit on a small square.
      Return the response as a JSON object.
    `;

    if (sport === 'Football') {
        prompt += `Examples for a soccer match: "Goal scored in the first 10 minutes", "Yellow card for diving", "Commentator mentions the weather", "A substitute scores a goal", "Red card shown", "Penalty kick awarded", "Header goal from a corner kick", "Goalkeeper makes a diving save".`
    } else if (sport === 'NHL') {
        prompt += `Examples for an NHL match: "Power play goal", "Shorthanded goal", "Goalie makes a glove save", "Fight breaks out", "Player gets a major penalty", "Successful penalty shot", "Empty net goal", "Hat-trick scored".`
    } else if (sport === 'NFL') {
        prompt += `Examples for an NFL match: "Touchdown pass over 20 yards", "Successful field goal over 40 yards", "Interception by the defense", "Fumble recovered", "Sack on the quarterback", "Two-point conversion attempted", "Challenge flag thrown by a coach", "Safety is scored".`
    }


    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt,
            config: {
                responseMimeType: "application/json",
                responseSchema: {
                    type: Type.OBJECT,
                    properties: {
                        squares: {
                            type: Type.ARRAY,
                            description: `An array of ${BINGO_SQUARE_COUNT} bingo square objects.`,
                            items: {
                                type: Type.OBJECT,
                                properties: {
                                    topic: {
                                        type: Type.STRING,
                                        description: 'The bingo square topic.',
                                    },
                                    dollarValue: {
                                        type: Type.NUMBER,
                                        description: 'A dollar value from 1 (common) to 9 (rare).',
                                    },
                                },
                                required: ["topic", "dollarValue"],
                            },
                        }
                    },
                    required: ["squares"],
                },
            },
        });

      const jsonText = response.text;
      const parsed = JSON.parse(jsonText);
      
      if (!parsed.squares || parsed.squares.length !== BINGO_SQUARE_COUNT) {
          throw new Error(`AI returned an incorrect number of squares. Expected ${BINGO_SQUARE_COUNT}, got ${parsed.squares?.length || 0}`);
      }

      return parsed.squares.map((square: any) => ({ ...square, selected: false }));

    } catch (error) {
      console.error("Error generating bingo card with Gemini:", error);
      throw new Error("Failed to generate bingo card. The AI service may be temporarily unavailable.");
    }
  },

  checkEventMatch: async (eventText: string, topic: string): Promise<boolean> => {
    const prompt = `
      Does the following live sports event description: "${eventText}" satisfy the condition for this bingo square: "${topic}"?
      Answer with a simple "YES" or "NO". Only one word.
    `;

    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt,
            config: {
                thinkingConfig: { thinkingBudget: 0 }
            }
        });
      
      const resultText = response.text.trim().toUpperCase();
      return resultText.includes("YES");

    } catch (error) {
      console.error("Error checking event match with Gemini:", error);
      return false;
    }
  }
};
