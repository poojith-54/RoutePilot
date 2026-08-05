import React, { useState } from 'react';
import { UserProfile } from '../types';
import { User, ShieldCheck, X, Sparkles, ArrowRight } from 'lucide-react';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLogin: (email: string) => void;
  onRegister: (data: Partial<UserProfile>) => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({
  isOpen,
  onClose,
  onLogin,
  onRegister,
}) => {
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [email, setEmail] = useState('alex.vance@techcorp.com');
  const [name, setName] = useState('Alex Vance');
  const [company, setCompany] = useState('TechCorp Innovation Center');
  const [department, setDepartment] = useState('Product Engineering');
  const [homeAddress, setHomeAddress] = useState('Greenwood Heights, Metro Station Area');
  const [officeAddress, setOfficeAddress] = useState('Cyber Tech Park, Building 4');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (mode === 'login') {
      onLogin(email);
    } else {
      onRegister({ name, email, company, department, homeAddress, officeAddress });
    }
    onClose();
  };

  const handleDemoFill = (type: 'alex' | 'sarah' | 'david') => {
    if (type === 'alex') {
      setEmail('alex.vance@techcorp.com');
      setName('Alex Vance');
      setDepartment('Product Engineering');
    } else if (type === 'sarah') {
      setEmail('sarah.jenkins@techcorp.com');
      setName('Sarah Jenkins');
      setDepartment('Design System Team');
    } else {
      setEmail('david.chen@techcorp.com');
      setName('David Chen');
      setDepartment('Platform Architecture');
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 max-w-md w-full shadow-2xl relative space-y-6">
        
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute right-5 top-5 text-slate-400 hover:text-white p-1 rounded-lg bg-slate-800/80"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="space-y-1">
          <div className="flex items-center space-x-2 text-xs font-bold text-emerald-400 uppercase tracking-wider">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>Corporate Employee Portal</span>
          </div>
          <h2 className="text-2xl font-bold text-white tracking-tight">
            {mode === 'login' ? 'Welcome to RoutePilot AI' : 'Employee Registration'}
          </h2>
          <p className="text-xs text-slate-300">
            Sign in with your company email to access AI multi-modal routes and coworker carpool matches.
          </p>
        </div>

        {/* Demo Quick Fill Buttons */}
        <div className="bg-slate-950 p-3 rounded-xl border border-slate-800 space-y-2">
          <span className="text-[10px] font-bold text-slate-400 uppercase block">Quick Demo Accounts:</span>
          <div className="grid grid-cols-3 gap-1.5 text-xs">
            <button
              type="button"
              onClick={() => handleDemoFill('alex')}
              className="px-2 py-1.5 rounded bg-slate-800 hover:bg-slate-700 text-slate-200 font-medium truncate"
            >
              Alex (Prod)
            </button>
            <button
              type="button"
              onClick={() => handleDemoFill('sarah')}
              className="px-2 py-1.5 rounded bg-slate-800 hover:bg-slate-700 text-slate-200 font-medium truncate"
            >
              Sarah (Design)
            </button>
            <button
              type="button"
              onClick={() => handleDemoFill('david')}
              className="px-2 py-1.5 rounded bg-slate-800 hover:bg-slate-700 text-slate-200 font-medium truncate"
            >
              David (Eng)
            </button>
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          
          {mode === 'register' && (
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-300">Full Name</label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-emerald-500"
              />
            </div>
          )}

          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-300">Work Email</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="alex.vance@techcorp.com"
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-emerald-500"
            />
          </div>

          {mode === 'register' && (
            <>
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-300">Company & Department</label>
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="text"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="Company"
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white"
                  />
                  <input
                    type="text"
                    value={department}
                    onChange={(e) => setDepartment(e.target.value)}
                    placeholder="Department"
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-300">Home Neighborhood & Office Hub</label>
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="text"
                    value={homeAddress}
                    onChange={(e) => setHomeAddress(e.target.value)}
                    placeholder="Home Address"
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white"
                  />
                  <input
                    type="text"
                    value={officeAddress}
                    onChange={(e) => setOfficeAddress(e.target.value)}
                    placeholder="Office Address"
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white"
                  />
                </div>
              </div>
            </>
          )}

          <button
            type="submit"
            className="w-full py-3 rounded-xl bg-emerald-500 text-slate-950 font-bold text-sm hover:bg-emerald-400 shadow-lg shadow-emerald-500/20 transition-all flex items-center justify-center space-x-1.5"
          >
            <span>{mode === 'login' ? 'Sign In to Portal' : 'Register Account'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        {/* Mode Switcher */}
        <div className="text-center pt-2 border-t border-slate-800">
          <button
            type="button"
            onClick={() => setMode(mode === 'login' ? 'register' : 'login')}
            className="text-xs text-slate-400 hover:text-emerald-400 font-medium"
          >
            {mode === 'login' ? "Don't have an account? Register here" : 'Already registered? Sign in here'}
          </button>
        </div>

      </div>
    </div>
  );
};
