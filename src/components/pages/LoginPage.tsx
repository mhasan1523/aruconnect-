import { motion } from 'motion/react';
import { PageType } from '../../App';
import { Eye, EyeOff } from 'lucide-react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { useState } from 'react';

interface LoginPageProps {
  onNavigate: (page: PageType) => void;
  onLogin?: () => void;
}

export function LoginPage({ onNavigate, onLogin }: LoginPageProps) {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Mock login - set logged in and navigate to home
    if (onLogin) {
      onLogin();
    }
    onNavigate('home');
  };

  return (
    <div className="min-h-screen bg-[#0A0A0F] flex items-center justify-center px-6 py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md"
      >
        {/* Logo */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-[#39D353] to-[#2ec248] rounded-2xl mb-6">
            <span className="text-2xl font-bold text-[#0A0A0F]">A</span>
          </div>
          <h1 className="text-3xl font-semibold text-white mb-2 tracking-tight">
            Welcome Back
          </h1>
          <p className="text-base text-[#71717A]">
            Sign in to continue to Aruconnect
          </p>
        </div>

        {/* Login Form */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-[#1a1d24] border border-[#2a2d34] rounded-[20px] p-8 shadow-premium"
        >
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Email Field */}
            <div>
              <label className="block text-sm font-medium text-white mb-2">
                Email
              </label>
              <Input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your@email.com"
                className="bg-[#0B0D10] border-[#2a2d34] text-white rounded-xl h-12 px-4 w-full focus:border-[#39D353] focus:ring-1 focus:ring-[#39D353]"
                required
              />
            </div>

            {/* Password Field */}
            <div>
              <label className="block text-sm font-medium text-white mb-2">
                Password
              </label>
              <div className="relative">
                <Input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="bg-[#0B0D10] border-[#2a2d34] text-white rounded-xl h-12 px-4 pr-12 w-full focus:border-[#39D353] focus:ring-1 focus:ring-[#39D353]"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-[#71717A] hover:text-white transition-colors"
                >
                  {showPassword ? (
                    <EyeOff className="h-5 w-5" />
                  ) : (
                    <Eye className="h-5 w-5" />
                  )}
                </button>
              </div>
            </div>

            {/* Forgot Password Link */}
            <div className="flex justify-end">
              <button
                type="button"
                className="text-sm text-[#39D353] hover:text-[#2ec248] transition-colors"
              >
                Forgot Password?
              </button>
            </div>

            {/* Sign In Button */}
            <Button
              type="submit"
              className="w-full bg-[#39D353] hover:bg-[#2ec248] text-[#0A0A0F] font-semibold rounded-xl h-12"
            >
              Sign In
            </Button>
          </form>
        </motion.div>

        {/* Sign Up Link */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-center mt-6"
        >
          <p className="text-sm text-[#71717A]">
            Don't have an account?{' '}
            <button
              onClick={() => onNavigate('new-signup')}
              className="text-[#39D353] hover:text-[#2ec248] font-medium transition-colors"
            >
              Sign Up
            </button>
          </p>
        </motion.div>
      </motion.div>
    </div>
  );
}