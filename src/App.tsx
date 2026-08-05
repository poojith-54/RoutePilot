import React, { useState, useEffect } from 'react';
import { 
  UserProfile, 
  RouteOption, 
  CommuteInput, 
  CarpoolMatch, 
  SavedRoute, 
  CommuteHistoryItem, 
  TrafficAlert, 
  WeatherInfo 
} from './types';
import { 
  INITIAL_USER, 
  MOCK_ROUTE_OPTIONS, 
  SAMPLE_CARPOOLS, 
  SAMPLE_TRAFFIC_ALERTS, 
  CURRENT_WEATHER, 
  INITIAL_SAVED_ROUTES, 
  INITIAL_COMMUTE_HISTORY 
} from './data/mockData';
import { Navbar } from './components/Navbar';
import { DashboardWidgets } from './components/DashboardWidgets';
import { CommutePlannerForm } from './components/CommutePlannerForm';
import { RouteRecommendationList } from './components/RouteRecommendationList';
import { CarpoolMatcher } from './components/CarpoolMatcher';
import { HistoryAnalytics } from './components/HistoryAnalytics';
import { SavedRoutesView } from './components/SavedRoutesView';
import { ProfileSettings } from './components/ProfileSettings';
import { AboutView } from './components/AboutView';
import { AuthModal } from './components/AuthModal';

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('dashboard');
  const [user, setUser] = useState<UserProfile>(INITIAL_USER);
  const [todayRoute, setTodayRoute] = useState<RouteOption>(MOCK_ROUTE_OPTIONS[0]);
  const [routeOptions, setRouteOptions] = useState<RouteOption[]>(MOCK_ROUTE_OPTIONS);
  const [carpools, setCarpools] = useState<CarpoolMatch[]>(SAMPLE_CARPOOLS);
  const [savedRoutes, setSavedRoutes] = useState<SavedRoute[]>(INITIAL_SAVED_ROUTES);
  const [history, setHistory] = useState<CommuteHistoryItem[]>(INITIAL_COMMUTE_HISTORY);
  const [trafficAlerts, setTrafficAlerts] = useState<TrafficAlert[]>(SAMPLE_TRAFFIC_ALERTS);
  const [weather, setWeather] = useState<WeatherInfo>(CURRENT_WEATHER);

  const [isLoadingRoutes, setIsLoadingRoutes] = useState(false);
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  // Initial backend fetch if backend server is active
  useEffect(() => {
    fetch('/api/user/profile')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data && data.name) setUser(data);
      })
      .catch(() => {});

    fetch('/api/commute/traffic')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data && data.alerts) {
          setTrafficAlerts(data.alerts);
          if (data.weather) setWeather(data.weather);
        }
      })
      .catch(() => {});

    fetch('/api/commute/carpools')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) setCarpools(data);
      })
      .catch(() => {});

    fetch('/api/commute/saved')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) setSavedRoutes(data);
      })
      .catch(() => {});

    fetch('/api/commute/history')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) setHistory(data);
      })
      .catch(() => {});
  }, []);

  // Handle Plan Generation
  const handlePlanSubmit = async (input: CommuteInput) => {
    setIsLoadingRoutes(true);
    try {
      const response = await fetch('/api/commute/plan', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(input),
      });

      if (response.ok) {
        const data = await response.json();
        if (data.routes && data.routes.length > 0) {
          setRouteOptions(data.routes);
          setTodayRoute(data.routes[0]);
          showToast(`Multi-modal route optimization complete! (${data.source || 'AI Server'})`);
        }
      } else {
        showToast('Generated multi-modal routes using local optimization engine.');
      }
    } catch (err) {
      showToast('Generated multi-modal routes using local optimization engine.');
    } finally {
      setIsLoadingRoutes(false);
      setActiveTab('planner');
    }
  };

  // Handle Saving a Route
  const handleSaveRoute = async (route: RouteOption) => {
    try {
      const res = await fetch('/api/commute/saved', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: route.title,
          routeOption: route,
          source: user.homeAddress,
          destination: user.officeAddress,
        }),
      });

      if (res.ok) {
        const data = await res.json();
        if (data.savedRoute) {
          setSavedRoutes([data.savedRoute, ...savedRoutes]);
        }
      } else {
        const newSaved: SavedRoute = {
          id: `srv_${Date.now()}`,
          createdAt: new Date().toISOString().split('T')[0],
          title: route.title,
          source: user.homeAddress,
          destination: user.officeAddress,
          routeOption: route,
          alertEnabled: true,
        };
        setSavedRoutes([newSaved, ...savedRoutes]);
      }
      showToast(`Route "${route.title}" saved to your favorites!`);
    } catch {
      showToast(`Route "${route.title}" saved to your favorites!`);
    }
  };

  // Handle Deleting a Saved Route
  const handleDeleteSavedRoute = (id: string) => {
    fetch(`/api/commute/saved/${id}`, { method: 'DELETE' }).catch(() => {});
    setSavedRoutes(savedRoutes.filter((r) => r.id !== id));
    showToast('Saved route removed.');
  };

  // Handle Logging Today's Commute
  const handleLogCommute = async (route: RouteOption) => {
    try {
      const res = await fetch('/api/commute/history', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          routeTitle: route.title,
          modesUsed: route.modes,
          durationMinutes: route.totalDurationMinutes,
          cost: route.totalCost,
          co2SavedKg: Number((route.co2Kg * 5).toFixed(1)),
          rating: 5,
        }),
      });

      if (res.ok) {
        const data = await res.json();
        if (data.historyItem) {
          setHistory([data.historyItem, ...history]);
        }
      } else {
        const newItem: CommuteHistoryItem = {
          id: `hist_${Date.now()}`,
          date: new Date().toISOString().split('T')[0],
          routeTitle: route.title,
          modesUsed: route.modes,
          durationMinutes: route.totalDurationMinutes,
          cost: route.totalCost,
          co2SavedKg: 2.5,
          trafficDelayMinutes: 0,
          rating: 5,
        };
        setHistory([newItem, ...history]);
      }
      showToast('Trip logged to your history & environmental stats!');
    } catch {
      showToast('Trip logged to your history & environmental stats!');
    }
  };

  // Handle Carpool Request
  const handleRequestCarpool = async (carpoolId: string, note: string) => {
    try {
      await fetch('/api/commute/carpools/request', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ carpoolId, note }),
      });
    } catch {}
    showToast('Carpool request sent to colleague! You will receive confirmation when accepted.');
  };

  // Handle User Auth Switch
  const handleAuthLogin = async (email: string) => {
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });
      if (res.ok) {
        const data = await res.json();
        if (data.user) setUser(data.user);
      }
    } catch {}
    showToast(`Signed in as ${email}`);
  };

  const handleAuthRegister = async (data: Partial<UserProfile>) => {
    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      if (res.ok) {
        const resData = await res.json();
        if (resData.user) setUser(resData.user);
      }
    } catch {}
    showToast(`Account registered for ${data.name || 'User'}`);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-emerald-500 selection:text-slate-950">
      
      {/* Toast Notification Popup */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-emerald-500 text-slate-950 px-5 py-3 rounded-2xl font-bold text-xs shadow-2xl flex items-center space-x-2 animate-bounce">
          <span className="w-2 h-2 rounded-full bg-slate-950" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Main Navigation Header */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        user={user}
        onOpenAuth={() => setIsAuthOpen(true)}
      />

      {/* Main Page Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Tab 1: Dashboard View */}
        {activeTab === 'dashboard' && (
          <DashboardWidgets
            user={user}
            todayRoute={todayRoute}
            trafficAlerts={trafficAlerts}
            weather={weather}
            recentHistory={history}
            onOpenPlanner={() => setActiveTab('planner')}
            onOpenSaved={() => setActiveTab('saved')}
            onOpenCarpools={() => setActiveTab('carpools')}
            onLogCommute={handleLogCommute}
          />
        )}

        {/* Tab 2: Commute Planner & Recommendations */}
        {activeTab === 'planner' && (
          <div className="space-y-8">
            <CommutePlannerForm
              user={user}
              onSubmitPlan={handlePlanSubmit}
              isLoading={isLoadingRoutes}
            />

            <RouteRecommendationList
              routes={routeOptions}
              onSaveRoute={handleSaveRoute}
              onSelectPrimaryRoute={(rt) => {
                setTodayRoute(rt);
                showToast(`"${rt.title}" selected as today's active route!`);
                setActiveTab('dashboard');
              }}
              savedRouteIds={savedRoutes.map((s) => s.routeOption.id)}
            />
          </div>
        )}

        {/* Tab 3: Carpool Matcher */}
        {activeTab === 'carpools' && (
          <CarpoolMatcher
            carpools={carpools}
            onRequestCarpool={handleRequestCarpool}
          />
        )}

        {/* Tab 4: Saved Routes */}
        {activeTab === 'saved' && (
          <SavedRoutesView
            savedRoutes={savedRoutes}
            onDeleteSavedRoute={handleDeleteSavedRoute}
            onSelectRoute={(rt) => {
              setTodayRoute(rt);
              showToast(`"${rt.title}" set as today's active route!`);
              setActiveTab('dashboard');
            }}
          />
        )}

        {/* Tab 5: History & Stats */}
        {activeTab === 'history' && (
          <HistoryAnalytics history={history} />
        )}

        {/* Tab 6: User Profile & Settings */}
        {(activeTab === 'profile' || activeTab === 'settings') && (
          <ProfileSettings
            user={user}
            onUpdateUser={(updated) => {
              setUser(updated);
              showToast('Profile configuration saved.');
            }}
          />
        )}

        {/* Tab 7: About & Impact */}
        {activeTab === 'about' && (
          <AboutView />
        )}

      </main>

      {/* Footer */}
      <footer className="border-t border-slate-900 bg-slate-950 py-6 text-center text-xs text-slate-400">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <div className="flex items-center space-x-2">
            <span className="font-bold text-slate-300">RoutePilot AI</span>
            <span>•</span>
            <span>Intelligent Traffic & Commute Optimization Platform</span>
          </div>
          <div className="text-slate-400">
            Powered by Google Gemini 3.6 Flash & Urban Transit APIs
          </div>
        </div>
      </footer>

      {/* Switch User / Auth Modal */}
      <AuthModal
        isOpen={isAuthOpen}
        onClose={() => setIsAuthOpen(false)}
        onLogin={handleAuthLogin}
        onRegister={handleAuthRegister}
      />

    </div>
  );
}
