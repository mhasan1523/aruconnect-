import { motion } from 'motion/react';
import { FileText, CreditCard, Camera, CheckCircle } from 'lucide-react';
import { Button } from './ui/button';
import { useState } from 'react';

interface IdentityVerificationProps {
  onComplete: () => void;
}

export function IdentityVerification({ onComplete }: IdentityVerificationProps) {
  const [selectedMethod, setSelectedMethod] = useState<string | null>(null);

  const verificationMethods = [
    {
      id: 'passport',
      icon: FileText,
      title: 'Passport',
      description: 'Upload a clear photo of your passport'
    },
    {
      id: 'license',
      icon: CreditCard,
      title: "Driver's License",
      description: 'Upload front and back of your license'
    },
    {
      id: 'selfie',
      icon: Camera,
      title: 'Selfie Verification',
      description: 'Take a selfie for facial recognition'
    }
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="min-h-screen bg-black flex items-center justify-center p-8"
    >
      <motion.div
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="max-w-2xl w-full"
      >
        <div className="bg-white border-2 border-green-500 rounded-lg p-12 shadow-lg shadow-green-500/20">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-black mb-2">Identity Verification</h1>
            <p className="text-gray-600">
              Choose a verification method to complete your registration
            </p>
          </div>

          <div className="space-y-4 mb-8">
            {verificationMethods.map((method) => {
              const Icon = method.icon;
              return (
                <button
                  key={method.id}
                  onClick={() => setSelectedMethod(method.id)}
                  className={`w-full flex items-center gap-4 p-6 border-2 rounded-lg transition-all ${
                    selectedMethod === method.id
                      ? 'border-green-500 bg-green-50'
                      : 'border-gray-300 hover:border-green-300'
                  }`}
                >
                  <Icon className={`h-8 w-8 ${selectedMethod === method.id ? 'text-green-500' : 'text-gray-400'}`} />
                  <div className="flex-1 text-left">
                    <h3 className="font-bold text-black">{method.title}</h3>
                    <p className="text-sm text-gray-600">{method.description}</p>
                  </div>
                  {selectedMethod === method.id && (
                    <CheckCircle className="h-6 w-6 text-green-500" />
                  )}
                </button>
              );
            })}
          </div>

          <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-8">
            <p className="text-sm text-gray-700 text-center">
              🔒 Secure third-party verification. We do not store sensitive documents.
            </p>
          </div>

          <div className="flex gap-4">
            <Button
              onClick={onComplete}
              disabled={!selectedMethod}
              className="flex-1 bg-green-500 hover:bg-green-600 text-black font-bold py-6"
            >
              Continue Verification
            </Button>
          </div>

          <p className="text-xs text-gray-500 text-center mt-6">
            By continuing, you agree to our verification partner's terms and privacy policy
          </p>
        </div>
      </motion.div>
    </motion.div>
  );
}
