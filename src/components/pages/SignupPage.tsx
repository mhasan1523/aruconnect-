import { motion } from 'motion/react';
import { PageType } from '../../App';
import { Eye, EyeOff, Users, Briefcase, Handshake, Upload, CheckCircle2, ArrowLeft } from 'lucide-react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { useState } from 'react';
import { VerifiedBadge } from '../VerifiedBadge';

interface SignupPageProps {
  onNavigate: (page: PageType) => void;
  onComplete: () => void;
}

type AccountType = 'creator' | 'client' | 'partner' | null;
type Step = 'account-type' | 'details' | 'verification' | 'success';

export function SignupPage({ onNavigate, onComplete }: SignupPageProps) {
  const [step, setStep] = useState<Step>('account-type');
  const [accountType, setAccountType] = useState<AccountType>(null);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: '',
  });

  const handleAccountTypeSelect = (type: AccountType) => {
    setAccountType(type);
    setStep('details');
  };

  const handleDetailsSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (accountType === 'creator') {
      setStep('verification');
    } else {
      setStep('success');
      setTimeout(() => {
        onComplete();
      }, 2000);
    }
  };

  const handleVerificationContinue = () => {
    setStep('success');
    setTimeout(() => {
      onComplete();
    }, 2000);
  };

  // Step 1: Account Type Selection
  if (step === 'account-type') {
    return (
      <div className="min-h-screen bg-[#0A0A0F] flex items-center justify-center px-6 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-2xl"
        >
          {/* Logo */}
          <div className="text-center mb-12">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-[#39D353] to-[#2ec248] rounded-2xl mb-6">
              <span className="text-2xl font-bold text-[#0A0A0F]">A</span>
            </div>
            <h1 className="text-3xl font-semibold text-white mb-2 tracking-tight">
              Create Your Account
            </h1>
            <p className="text-base text-[#71717A]">
              Join Aruconnect to connect, collaborate, and grow.
            </p>
          </div>

          {/* Account Type Cards */}
          <div className="grid md:grid-cols-3 gap-4 mb-6">
            <motion.button
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              onClick={() => handleAccountTypeSelect('creator')}
              className="bg-[#1a1d24] border border-[#2a2d34] rounded-[20px] p-8 hover:border-[#39D353] transition-all text-center group shadow-premium"
            >
              <div className="w-14 h-14 bg-[#39D353]/10 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:bg-[#39D353]/20 transition-colors">
                <Users className="h-7 w-7 text-[#39D353]" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">Creator</h3>
              <p className="text-sm text-[#71717A]">
                Build projects and showcase your work
              </p>
            </motion.button>

            <motion.button
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              onClick={() => handleAccountTypeSelect('client')}
              className="bg-[#1a1d24] border border-[#2a2d34] rounded-[20px] p-8 hover:border-[#39D353] transition-all text-center group shadow-premium"
            >
              <div className="w-14 h-14 bg-[#39D353]/10 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:bg-[#39D353]/20 transition-colors">
                <Briefcase className="h-7 w-7 text-[#39D353]" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">Client</h3>
              <p className="text-sm text-[#71717A]">
                Find creators to bring your ideas to life
              </p>
            </motion.button>

            <motion.button
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              onClick={() => handleAccountTypeSelect('partner')}
              className="bg-[#1a1d24] border border-[#2a2d34] rounded-[20px] p-8 hover:border-[#39D353] transition-all text-center group shadow-premium"
            >
              <div className="w-14 h-14 bg-[#39D353]/10 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:bg-[#39D353]/20 transition-colors">
                <Handshake className="h-7 w-7 text-[#39D353]" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">Partner</h3>
              <p className="text-sm text-[#71717A]">
                Collaborate on enterprise projects
              </p>
            </motion.button>
          </div>

          {/* Login Link */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-center"
          >
            <p className="text-sm text-[#71717A]">
              Already have an account?{' '}
              <button
                onClick={() => onNavigate('login')}
                className="text-[#39D353] hover:text-[#2ec248] font-medium transition-colors"
              >
                Sign In
              </button>
            </p>
          </motion.div>
        </motion.div>
      </div>
    );
  }

  // Step 2: Basic Details
  if (step === 'details') {
    return (
      <div className="min-h-screen bg-[#0A0A0F] flex items-center justify-center px-6 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-md"
        >
          {/* Back Button */}
          <button
            onClick={() => setStep('account-type')}
            className="flex items-center gap-2 text-[#71717A] hover:text-white mb-8 transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            <span className="text-sm">Back</span>
          </button>

          {/* Header */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-[#39D353] to-[#2ec248] rounded-2xl mb-6">
              <span className="text-2xl font-bold text-[#0A0A0F]">A</span>
            </div>
            <h1 className="text-3xl font-semibold text-white mb-2 tracking-tight">
              Basic Details
            </h1>
            <p className="text-base text-[#71717A]">
              Account Type: <span className="text-[#39D353] capitalize">{accountType}</span>
            </p>
          </div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-[#1a1d24] border border-[#2a2d34] rounded-[20px] p-8 shadow-premium"
          >
            <form onSubmit={handleDetailsSubmit} className="space-y-6">
              {/* Full Name */}
              <div>
                <label className="block text-sm font-medium text-white mb-2">
                  Full Name
                </label>
                <Input
                  type="text"
                  value={formData.fullName}
                  onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                  placeholder="John Doe"
                  className="bg-[#0B0D10] border-[#2a2d34] text-white rounded-xl h-12 px-4 w-full focus:border-[#39D353] focus:ring-1 focus:ring-[#39D353]"
                  required
                />
              </div>

              {/* Email */}
              <div>
                <label className="block text-sm font-medium text-white mb-2">
                  Email
                </label>
                <Input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="your@email.com"
                  className="bg-[#0B0D10] border-[#2a2d34] text-white rounded-xl h-12 px-4 w-full focus:border-[#39D353] focus:ring-1 focus:ring-[#39D353]"
                  required
                />
              </div>

              {/* Password */}
              <div>
                <label className="block text-sm font-medium text-white mb-2">
                  Password
                </label>
                <div className="relative">
                  <Input
                    type={showPassword ? 'text' : 'password'}
                    value={formData.password}
                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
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

              {/* Confirm Password */}
              <div>
                <label className="block text-sm font-medium text-white mb-2">
                  Confirm Password
                </label>
                <div className="relative">
                  <Input
                    type={showConfirmPassword ? 'text' : 'password'}
                    value={formData.confirmPassword}
                    onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                    placeholder="••••••••"
                    className="bg-[#0B0D10] border-[#2a2d34] text-white rounded-xl h-12 px-4 pr-12 w-full focus:border-[#39D353] focus:ring-1 focus:ring-[#39D353]"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-[#71717A] hover:text-white transition-colors"
                  >
                    {showConfirmPassword ? (
                      <EyeOff className="h-5 w-5" />
                    ) : (
                      <Eye className="h-5 w-5" />
                    )}
                  </button>
                </div>
              </div>

              {/* Continue Button */}
              <Button
                type="submit"
                className="w-full bg-[#39D353] hover:bg-[#2ec248] text-[#0A0A0F] font-semibold rounded-xl h-12"
              >
                Continue
              </Button>
            </form>
          </motion.div>
        </motion.div>
      </div>
    );
  }

  // Step 3: Verification (for creators only)
  if (step === 'verification') {
    return (
      <div className="min-h-screen bg-[#0A0A0F] flex items-center justify-center px-6 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-md"
        >
          {/* Header */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-[#39D353] to-[#2ec248] rounded-2xl mb-6">
              <span className="text-2xl font-bold text-[#0A0A0F]">A</span>
            </div>
            <h1 className="text-3xl font-semibold text-white mb-2 tracking-tight">
              Identity Verification
            </h1>
            <p className="text-base text-[#71717A]">
              Complete verification to activate your creator account.
            </p>
          </div>

          {/* Verification Options */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-[#1a1d24] border border-[#2a2d34] rounded-[20px] p-8 shadow-premium mb-6"
          >
            <div className="space-y-4">
              {/* Passport */}
              <button className="w-full bg-[#0B0D10] border border-[#2a2d34] rounded-xl p-4 hover:border-[#39D353] transition-all text-left group">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-[#39D353]/10 rounded-xl flex items-center justify-center group-hover:bg-[#39D353]/20 transition-colors">
                    <Upload className="h-6 w-6 text-[#39D353]" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-white font-medium mb-1">Passport Upload</h3>
                    <p className="text-sm text-[#71717A]">Upload photo of your passport</p>
                  </div>
                </div>
              </button>

              {/* Driver's License */}
              <button className="w-full bg-[#0B0D10] border border-[#2a2d34] rounded-xl p-4 hover:border-[#39D353] transition-all text-left group">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-[#39D353]/10 rounded-xl flex items-center justify-center group-hover:bg-[#39D353]/20 transition-colors">
                    <Upload className="h-6 w-6 text-[#39D353]" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-white font-medium mb-1">Driver's License</h3>
                    <p className="text-sm text-[#71717A]">Upload front & back photos</p>
                  </div>
                </div>
              </button>

              {/* Selfie Verification */}
              <button className="w-full bg-[#0B0D10] border border-[#2a2d34] rounded-xl p-4 hover:border-[#39D353] transition-all text-left group">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-[#39D353]/10 rounded-xl flex items-center justify-center group-hover:bg-[#39D353]/20 transition-colors">
                    <Upload className="h-6 w-6 text-[#39D353]" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-white font-medium mb-1">Selfie Verification</h3>
                    <p className="text-sm text-[#71717A]">Take a selfie for verification</p>
                  </div>
                </div>
              </button>
            </div>

            {/* Continue Button */}
            <Button
              onClick={handleVerificationContinue}
              className="w-full bg-[#39D353] hover:bg-[#2ec248] text-[#0A0A0F] font-semibold rounded-xl h-12 mt-6"
            >
              Continue Verification
            </Button>
          </motion.div>

          {/* Security Note */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="bg-[#0B0D10] border border-[#2a2d34] rounded-xl p-4 text-center"
          >
            <p className="text-sm text-[#71717A]">
              🔒 Secure third-party verification. We do not store sensitive documents.
            </p>
          </motion.div>
        </motion.div>
      </div>
    );
  }

  // Step 4: Success
  if (step === 'success') {
    return (
      <div className="min-h-screen bg-[#0A0A0F] flex items-center justify-center px-6 py-12">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="w-full max-w-md text-center"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: 'spring' }}
            className="inline-flex items-center justify-center w-24 h-24 bg-gradient-to-br from-[#39D353] to-[#2ec248] rounded-full mb-8"
          >
            <CheckCircle2 className="h-12 w-12 text-[#0A0A0F]" />
          </motion.div>

          <h1 className="text-3xl font-semibold text-white mb-4 tracking-tight">
            {accountType === 'creator' ? 'Verification Complete!' : 'Account Created!'}
          </h1>
          
          {accountType === 'creator' && (
            <div className="flex items-center justify-center gap-2 mb-4">
              <VerifiedBadge size="md" />
              <span className="text-[#39D353] font-medium">Verified Creator</span>
            </div>
          )}

          <p className="text-base text-[#71717A] mb-8">
            Welcome to Aruconnect. Redirecting you to the platform...
          </p>

          <motion.div
            initial={{ width: 0 }}
            animate={{ width: '100%' }}
            transition={{ duration: 2 }}
            className="h-1 bg-[#39D353] rounded-full"
          />
        </motion.div>
      </div>
    );
  }

  return null;
}
