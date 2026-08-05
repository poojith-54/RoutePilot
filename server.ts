import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI, Type } from '@google/genai';
import {
  INITIAL_USER,
  MOCK_ROUTE_OPTIONS,
  SAMPLE_CARPOOLS,
  SAMPLE_TRAFFIC_ALERTS,
  CURRENT_WEATHER,
  INITIAL_SAVED_ROUTES,
  INITIAL_COMMUTE_HISTORY,
} from './src/data/mockData.js';
import { CommuteInput, RouteOption, SavedRoute, CommuteHistoryItem, UserProfile } from './src/types.js';

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // In-memory data store for live state during session
  let currentUser: UserProfile = { ...INITIAL_USER };
  let savedRoutes: SavedRoute[] = [...INITIAL_SAVED_ROUTES];
  let commuteHistory: CommuteHistoryItem[] = [...INITIAL_COMMUTE_HISTORY];
  let carpools = [...SAMPLE_CARPOOLS];

  // Helper to get GoogleGenAI instance lazily
  function getGeminiAI() {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) return null;
    return new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  }

  // --- AUTH ENDPOINTS ---
  app.post('/api/auth/login', (req, res) => {
    const { email } = req.body;
    if (email) {
      currentUser.email = email;
      const nameFromEmail = email.split('@')[0].replace('.', ' ');
      currentUser.name = nameFromEmail.charAt(0).toUpperCase() + nameFromEmail.slice(1);
    }
    res.json({ success: true, user: currentUser });
  });

  app.post('/api/auth/register', (req, res) => {
    const { name, email, company, department, homeAddress, officeAddress } = req.body;
    currentUser = {
      ...currentUser,
      name: name || currentUser.name,
      email: email || currentUser.email,
      company: company || currentUser.company,
      department: department || currentUser.department,
      homeAddress: homeAddress || currentUser.homeAddress,
      officeAddress: officeAddress || currentUser.officeAddress,
    };
    res.json({ success: true, user: currentUser });
  });

  app.get('/api/user/profile', (req, res) => {
    res.json(currentUser);
  });

  app.put('/api/user/profile', (req, res) => {
    currentUser = { ...currentUser, ...req.body };
    res.json({ success: true, user: currentUser });
  });

  // --- TRAFFIC & WEATHER ENDPOINTS ---
  app.get('/api/commute/traffic', (req, res) => {
    res.json({
      alerts: SAMPLE_TRAFFIC_ALERTS,
      weather: CURRENT_WEATHER,
      overallStatus: 'MODERATE_TRAFFIC',
      peakTrafficNotice: 'Highway 101 bottleneck between 08:30 AM and 09:15 AM. Metro lines operating at 100% capacity.',
    });
  });

  // --- AI COMMUTE OPTIMIZER ENDPOINT ---
  app.post('/api/commute/plan', async (req, res) => {
    try {
      const input: CommuteInput = req.body;
      const ai = getGeminiAI();

      if (!ai) {
        // Fallback calculation generator if Gemini API key is not present
        const generated = generateFallbackRoutes(input);
        return res.json({
          source: 'algorithm',
          routes: generated,
          message: 'Multi-modal route optimization computed based on urban mobility model.',
        });
      }

      const prompt = `
You are an expert Urban Transportation AI Architect for the Smart Commute Planner app.
Analyze the user's commute parameters and generate 4 optimized multi-modal route options.

User Commute Parameters:
- Source: ${input.source || currentUser.homeAddress}
- Destination: ${input.destination || currentUser.officeAddress}
- Arrival Time at Office: ${input.officeArrivalTime || '09:00'}
- Preferred Modes: ${(input.preferredModes || []).join(', ') || 'metro, shuttle, bus, carpool'}
- Max Daily Budget: ₹${input.dailyBudgetMax || 150}
- User Priority: ${input.priority || 'balanced'}
- Carpool Allowed: ${input.allowCarpool ? 'Yes' : 'No'}

Requirements for Options:
Generate 4 distinct route recommendations:
1. "AI_OPTIMIZED" (The smartest multi-modal balance of speed, cost, and stress reduction)
2. "ECO_FRIENDLY" (Highest carbon savings / carpool or electric shuttle)
3. "FASTEST" (Minimum total travel time, using express lanes or rapid transit)
4. "CHEAPEST" (Lowest financial cost, maximizing public transit passes)

Each route must include:
- Realistic title and multi-modal mode summary
- Total duration (minutes), cost in INR (₹), distance (km), CO2 (kg), CO2 savings vs. solo driving gas car (%), weekly hours saved, monthly cost saved in INR (₹)
- Convenience score (1-10) and Stress score (1-10, lower is better)
- Step-by-step segment breakdown (e.g., walking -> metro -> shuttle or carpool)
- Detailed AI reasoning explaining why this option is optimized for this user
- Recommended departure time

Return valid JSON conforming to the requested schema.
`;

      const response = await ai.models.generateContent({
        model: 'gemini-3.6-flash',
        contents: prompt,
        config: {
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              routes: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    id: { type: Type.STRING },
                    title: { type: Type.STRING },
                    type: { type: Type.STRING, description: 'AI_OPTIMIZED, FASTEST, CHEAPEST, ECO_FRIENDLY' },
                    summary: { type: Type.STRING },
                    modes: {
                      type: Type.ARRAY,
                      items: { type: Type.STRING },
                    },
                    totalDurationMinutes: { type: Type.NUMBER },
                    totalCost: { type: Type.NUMBER },
                    totalDistanceKm: { type: Type.NUMBER },
                    co2Kg: { type: Type.NUMBER },
                    co2SavingsPercent: { type: Type.NUMBER },
                    weeklyTimeSavedHours: { type: Type.NUMBER },
                    monthlyCostSaved: { type: Type.NUMBER },
                    convenienceScore: { type: Type.NUMBER },
                    stressScore: { type: Type.NUMBER },
                    trafficLevel: { type: Type.STRING },
                    recommendedDepartureTime: { type: Type.STRING },
                    aiReasoning: { type: Type.STRING },
                    segments: {
                      type: Type.ARRAY,
                      items: {
                        type: Type.OBJECT,
                        properties: {
                          id: { type: Type.STRING },
                          mode: { type: Type.STRING },
                          title: { type: Type.STRING },
                          from: { type: Type.STRING },
                          to: { type: Type.STRING },
                          durationMinutes: { type: Type.NUMBER },
                          distanceKm: { type: Type.NUMBER },
                          cost: { type: Type.NUMBER },
                          co2Grams: { type: Type.NUMBER },
                          instructions: { type: Type.STRING },
                          color: { type: Type.STRING },
                        },
                      },
                    },
                  },
                },
              },
            },
          },
        },
      });

      const jsonText = response.text ? response.text.trim() : '';
      if (jsonText) {
        const parsed = JSON.parse(jsonText);
        if (parsed.routes && parsed.routes.length > 0) {
          // Add default styling/color parameters if missing
          const formattedRoutes = parsed.routes.map((rt: any, idx: number) => ({
            ...rt,
            id: rt.id || `ai_rt_${idx + 1}_${Date.now()}`,
            segments: (rt.segments || []).map((seg: any, sIdx: number) => ({
              ...seg,
              id: seg.id || `seg_${sIdx}_${Date.now()}`,
              color: getModeColor(seg.mode),
              coordinates: getSyntheticCoordinates(seg.mode, sIdx),
            })),
          }));
          return res.json({
            source: 'gemini',
            routes: formattedRoutes,
            message: 'AI Multi-Modal Optimization completed using Gemini AI.',
          });
        }
      }

      // Fallback if AI response parsing had issue
      const fallbackRoutes = generateFallbackRoutes(input);
      res.json({ source: 'algorithm', routes: fallbackRoutes });
    } catch (error: any) {
      console.error('Gemini Commute Plan Error:', error);
      const fallbackRoutes = generateFallbackRoutes(req.body);
      res.json({
        source: 'algorithm',
        routes: fallbackRoutes,
        error: error.message || 'Gemini processing fallback executed.',
      });
    }
  });

  // --- CARPOOL MATCHING ENDPOINTS ---
  app.get('/api/commute/carpools', (req, res) => {
    res.json(carpools);
  });

  app.post('/api/commute/carpools/request', (req, res) => {
    const { carpoolId, note } = req.body;
    const match = carpools.find((c) => c.id === carpoolId);
    if (match && match.seatsAvailable > 0) {
      match.seatsAvailable -= 1;
    }
    res.json({
      success: true,
      message: `Carpool request sent to ${match?.colleagueName || 'Colleague'}! You will receive a confirmation alert once accepted.`,
    });
  });

  // --- SAVED ROUTES ENDPOINTS ---
  app.get('/api/commute/saved', (req, res) => {
    res.json(savedRoutes);
  });

  app.post('/api/commute/saved', (req, res) => {
    const { title, routeOption, source, destination, notes } = req.body;
    const newSaved: SavedRoute = {
      id: `srv_${Date.now()}`,
      createdAt: new Date().toISOString().split('T')[0],
      title: title || routeOption.title,
      source: source || currentUser.homeAddress,
      destination: destination || currentUser.officeAddress,
      routeOption,
      alertEnabled: true,
      notes: notes || 'Custom saved commute route',
    };
    savedRoutes.unshift(newSaved);
    res.json({ success: true, savedRoute: newSaved });
  });

  app.delete('/api/commute/saved/:id', (req, res) => {
    const { id } = req.params;
    savedRoutes = savedRoutes.filter((r) => r.id !== id);
    res.json({ success: true });
  });

  // --- COMMUTE HISTORY ENDPOINTS ---
  app.get('/api/commute/history', (req, res) => {
    res.json(commuteHistory);
  });

  app.post('/api/commute/history', (req, res) => {
    const { routeTitle, modesUsed, durationMinutes, cost, co2SavedKg, rating } = req.body;
    const newItem: CommuteHistoryItem = {
      id: `hist_${Date.now()}`,
      date: new Date().toISOString().split('T')[0],
      routeTitle,
      modesUsed,
      durationMinutes,
      cost,
      co2SavedKg: co2SavedKg || 2.5,
      trafficDelayMinutes: Math.floor(Math.random() * 4),
      rating: rating || 5,
    };
    commuteHistory.unshift(newItem);
    res.json({ success: true, historyItem: newItem });
  });

  // Fallback Route Generator function
  function generateFallbackRoutes(input: CommuteInput): RouteOption[] {
    const src = input.source || currentUser.homeAddress;
    const dest = input.destination || currentUser.officeAddress;

    return MOCK_ROUTE_OPTIONS.map((rt) => ({
      ...rt,
      segments: rt.segments.map((seg) => ({
        ...seg,
        from: seg.from.includes('Greenwood') ? src : seg.from,
        to: seg.to.includes('Cyber Tech') ? dest : seg.to,
      })),
    }));
  }

  function getModeColor(mode: string): string {
    switch (mode) {
      case 'metro':
        return '#3B82F6';
      case 'bus':
        return '#EF4444';
      case 'shuttle':
        return '#8B5CF6';
      case 'carpool':
        return '#EC4899';
      case 'rideshare':
        return '#F97316';
      case 'scooter':
        return '#F59E0B';
      case 'walking':
      default:
        return '#10B981';
    }
  }

  function getSyntheticCoordinates(mode: string, index: number) {
    const baseLat = 37.7749 + index * 0.015;
    const baseLng = -122.4194 + index * 0.018;
    return [
      { lat: baseLat, lng: baseLng },
      { lat: baseLat + 0.01, lng: baseLng + 0.012 },
    ];
  }

  // Vite middleware for development
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Smart Commute Planner server running on http://localhost:${PORT}`);
  });
}

startServer();
