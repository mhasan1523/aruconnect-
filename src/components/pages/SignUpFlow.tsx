import { motion, AnimatePresence } from 'motion/react';
import { useState } from 'react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { FileText, CreditCard, Camera, CheckCircle, Shield, Users, Briefcase, Building2 } from 'lucide-react';
import { VerifiedBadge } from '../VerifiedBadge';

interface SignUpFlowProps {
  onComplete: () => void;
}

export function SignUpFlow({ onComplete }: SignUpFlowProps) {
  const [step, setStep] = useState(1);
  const [accountType, setAccountType] = useState<string | null>(null);
  const [verificationMethod, setVerificationMethod] = useState<string | null>(null);

  const accountTypes = [
    {
      id: 'creator',
      icon: Users,
      title: 'Creator',
      description: 'Showcase your talent and collaborate with clients',
    },
    {
      id: 'client',
      icon: Briefcase,
      title: 'Client',
      description: 'Find and hire talented creators for your projects',
    },
    {
      id: 'partner',
      icon: Building2,
      title: 'Partner',
      description: 'Join our ecosystem as a strategic partner',
    },
  ];

  const verificationMethods = [
    {
      id: 'passport',
      icon: FileText,
      title: 'Passport',
      description: 'Upload a clear photo of your passport',
    },
    {
      id: 'license',
      icon: CreditCard,
      title: "Driver's License",
      description: 'Upload front and back of your license',
    },
    {
      id: 'selfie',
      icon: Camera,
      title: 'Selfie Verification',
      description: 'Take a selfie for facial recognition',
    },
  ];

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-[#0A0A0F]">
      <div className="w-full max-w-2xl">
        {/* Progress indicator */}
        <div className="mb-12">
          <div className="flex items-center justify-center gap-3 mb-6">
            {[1, 2, 3].map((i) => (
              <div key={i} className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-semibold transition-all ${
                  i < step ? 'bg-[#39D353] text-[#0A0A0F]' :
                  i === step ? 'bg-white/[0.06] text-white border-2 border-[#39D353]' :
                  'bg-white/[0.04] text-[#71717A]'
                }`}>
                  {i < step ? <CheckCircle className="w-5 h-5" /> : i}
                </div>
                {i < 3 && (
                  <div className={`w-16 h-0.5 transition-all ${
                    i < step ? 'bg-[#39D353]' : 'bg-white/[0.06]'
                  }`}></div>
                )}
              </div>
            ))}
          </div>
          <p className="text-center text-[#71717A] text-sm">
            Step {step} of 3
          </p>
        </div>

        <AnimatePresence mode="wait">
          {/* Step 1: Account Type */}
          {step === 1 && (
            <motion.div
              key="step1"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="glass rounded-2xl p-10 shadow-premium"
            >
              <h1 className="text-3xl font-semibold text-white mb-2 tracking-tight">
                Choose Account Type
              </h1>
              <p className="text-[#71717A] mb-8">
                Select how you'll use Aruconnect
              </p>

              <div className="space-y-3 mb-10">
                {accountTypes.map((type) => {
                  const Icon = type.icon;
                  return (
                    <button
                      key={type.id}
                      onClick={() => setAccountType(type.id)}
                      className={`w-full flex items-center gap-4 p-5 rounded-xl border transition-all ${
                        accountType === type.id
                          ? 'border-[#39D353] bg-[#39D353]/[0.06]'
                          : 'border-white/[0.06] hover:border-white/10 bg-white/[0.02]'
                      }`}
                    >
                      <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${
                        accountType === type.id ? 'bg-[#39D353]' : 'bg-white/[0.06]'
                      }`}>
                        <Icon className={`h-5 w-5 ${accountType === type.id ? 'text-[#0A0A0F]' : 'text-white'}`} />
                      </div>
                      <div className="flex-1 text-left">
                        <h3 className="font-semibold text-white mb-0.5">{type.title}</h3>
                        <p className="text-sm text-[#71717A]">{type.description}</p>
                      </div>
                      {accountType === type.id && (
                        <CheckCircle className="h-5 w-5 text-[#39D353]" />
                      )}
                    </button>
                  );
                })}
              </div>

              <Button
                onClick={() => setStep(2)}
                disabled={!accountType}
                className="w-full bg-[#39D353] hover:bg-[#39D353]/90 text-[#0A0A0F] font-semibold py-3 rounded-lg disabled:opacity-40 disabled:cursor-not-allowed transition-all"
              >
                Continue
              </Button>
            </motion.div>
          )}

          {/* Step 2: Basic Details */}
          {step === 2 && (
            <motion.div
              key="step2"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="glass rounded-2xl p-10 shadow-premium"
            >
              <h1 className="text-3xl font-semibold text-white mb-2 tracking-tight">
                Create Your Account
              </h1>
              <p className="text-[#71717A] mb-8">
                Enter your basic information
              </p>

              <form className="space-y-5 mb-10">
                <div>
                  <label className="block text-white text-sm font-medium mb-2">Full Name</label>
                  <Input
                    placeholder="John Doe"
                    className="bg-white/[0.04] border-white/[0.06] text-white placeholder:text-[#71717A] rounded-lg h-11 focus:border-[#39D353] transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-white text-sm font-medium mb-2">Email</label>
                  <Input
                    type="email"
                    placeholder="john@example.com"
                    className="bg-white/[0.04] border-white/[0.06] text-white placeholder:text-[#71717A] rounded-lg h-11 focus:border-[#39D353] transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-white text-sm font-medium mb-2">Password</label>
                  <Input
                    type="password"
                    placeholder="Create a strong password"
                    className="bg-white/[0.04] border-white/[0.06] text-white placeholder:text-[#71717A] rounded-lg h-11 focus:border-[#39D353] transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-white text-sm font-medium mb-2">Confirm Password</label>
                  <Input
                    type="password"
                    placeholder="Confirm your password"
                    className="bg-white/[0.04] border-white/[0.06] text-white placeholder:text-[#71717A] rounded-lg h-11 focus:border-[#39D353] transition-colors"
                  />
                </div>
              </form>

              <div className="flex gap-3">
                <Button
                  onClick={() => setStep(1)}
                  variant="outline"
                  className="flex-1 border-white/[0.06] text-white hover:bg-white/[0.04] rounded-lg py-3"
                >
                  Back
                </Button>
                <Button
                  onClick={() => setStep(3)}
                  className="flex-1 bg-[#39D353] hover:bg-[#39D353]/90 text-[#0A0A0F] font-semibold py-3 rounded-lg"
                >
                  Continue
                </Button>
              </div>
            </motion.div>
          )}

          {/* Step 3: Identity Verification */}
          {step === 3 && (
            <motion.div
              key="step3"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="glass rounded-2xl p-10 shadow-premium"
            >
              <div className="flex items-center gap-3 mb-2">
                <h1 className="text-3xl font-semibold text-white tracking-tight">
                  Identity Verification
                </h1>
                <VerifiedBadge size="md" />
              </div>
              <p className="text-[#71717A] mb-8">
                Choose a verification method to complete registration
              </p>

              <div className="space-y-3 mb-8">
                {verificationMethods.map((method) => {
                  const Icon = method.icon;
                  return (
                    <button
                      key={method.id}
                      onClick={() => setVerificationMethod(method.id)}
                      className={`w-full flex items-center gap-4 p-5 rounded-xl border transition-all ${
                        verificationMethod === method.id
                          ? 'border-[#39D353] bg-[#39D353]/[0.06]'
                          : 'border-white/[0.06] hover:border-white/10 bg-white/[0.02]'
                      }`}
                    >
                      <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${
                        verificationMethod === method.id ? 'bg-[#39D353]' : 'bg-white/[0.06]'
                      }`}>
                        <Icon className={`h-5 w-5 ${verificationMethod === method.id ? 'text-[#0A0A0F]' : 'text-white'}`} />
                      </div>
                      <div className="flex-1 text-left">
                        <h3 className="font-semibold text-white mb-0.5">{method.title}</h3>
                        <p className="text-sm text-[#71717A]">{method.description}</p>
                      </div>
                      {verificationMethod === method.id && (
                        <CheckCircle className="h-5 w-5 text-[#39D353]" />
                      )}
                    </button>
                  );
                })}
              </div>

              <div className="glass rounded-xl p-4 mb-10 border border-[#39D353]/20 bg-[#39D353]/[0.04]">
                <div className="flex items-start gap-3">
                  <Shield className="h-5 w-5 text-[#39D353] flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm text-white/90 font-medium mb-1">
                      Secure Third-Party Verification
                    </p>
                    <p className="text-xs text-[#71717A]">
                      We do not store sensitive documents. All verification is handled by our trusted security partners.
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex gap-3">
                <Button
                  onClick={() => setStep(2)}
                  variant="outline"
                  className="flex-1 border-white/[0.06] text-white hover:bg-white/[0.04] rounded-lg py-3"
                >
                  Back
                </Button>
                <Button
                  onClick={onComplete}
                  disabled={!verificationMethod}
                  className="flex-1 bg-[#39D353] hover:bg-[#39D353]/90 text-[#0A0A0F] font-semibold py-3 rounded-lg disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  Complete Verification
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}