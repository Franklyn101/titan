'use client';

import { useState } from 'react';
import Link from 'next/link';
import { User, Mail, Phone, Globe, Lock } from 'lucide-react';

const COUNTRIES = [
  'Afghanistan', 'Albania', 'Algeria', 'American Samoa', 'Andorra', 'Angola', 'Anguilla',
  'Antigua & Barbuda', 'Argentina', 'Armenia', 'Aruba', 'Australia', 'Austria', 'Azerbaijan',
  'Bahamas', 'Bahrain', 'Bangladesh', 'Barbados', 'Belarus', 'Belgium', 'Belize', 'Benin',
  'Bermuda', 'Bhutan', 'Bolivia', 'Bosnia & Herzegovina', 'Botswana', 'Brazil', 'Brunei',
  'Bulgaria', 'Burkina Faso', 'Burundi', 'Cambodia', 'Cameroon', 'Canada', 'Cape Verde',
  'Cayman Islands', 'Central African Republic', 'Chad', 'Chile', 'China', 'Colombia', 'Comoros',
  'Congo', 'Costa Rica', 'Croatia', 'Cuba', 'Cyprus', 'Czech Republic', 'Denmark', 'Djibouti',
  'Dominica', 'Dominican Republic', 'Ecuador', 'Egypt', 'El Salvador', 'Equatorial Guinea',
  'Eritrea', 'Estonia', 'Ethiopia', 'Fiji', 'Finland', 'France', 'Gabon', 'Gambia', 'Georgia',
  'Germany', 'Ghana', 'Gibraltar', 'Greece', 'Greenland', 'Grenada', 'Guatemala', 'Guinea',
  'Guinea-Bissau', 'Guyana', 'Haiti', 'Honduras', 'Hong Kong', 'Hungary', 'Iceland', 'India',
  'Indonesia', 'Iran', 'Iraq', 'Ireland', 'Israel', 'Italy', 'Jamaica', 'Japan', 'Jordan',
  'Kazakhstan', 'Kenya', 'Kiribati', 'Korea North', 'Korea South', 'Kuwait', 'Kyrgyzstan',
  'Laos', 'Latvia', 'Lebanon', 'Lesotho', 'Liberia', 'Libya', 'Liechtenstein', 'Lithuania',
  'Luxembourg', 'Macau', 'Macedonia', 'Madagascar', 'Malawi', 'Malaysia', 'Maldives', 'Mali',
  'Malta', 'Marshall Islands', 'Martinique', 'Mauritania', 'Mauritius', 'Mexico', 'Micronesia',
  'Moldova', 'Monaco', 'Mongolia', 'Montenegro', 'Morocco', 'Mozambique', 'Myanmar', 'Namibia',
  'Nauru', 'Nepal', 'Netherlands', 'New Zealand', 'Nicaragua', 'Niger', 'Nigeria', 'Norway',
  'Oman', 'Pakistan', 'Palau', 'Palestine', 'Panama', 'Papua New Guinea', 'Paraguay', 'Peru',
  'Philippines', 'Poland', 'Portugal', 'Puerto Rico', 'Qatar', 'Romania', 'Russia', 'Rwanda',
  'Samoa', 'San Marino', 'Sao Tome & Principe', 'Saudi Arabia', 'Senegal', 'Serbia', 'Seychelles',
  'Sierra Leone', 'Singapore', 'Slovakia', 'Slovenia', 'Solomon Islands', 'Somalia', 'South Africa',
  'South Sudan', 'Spain', 'Sri Lanka', 'Sudan', 'Suriname', 'Sweden', 'Switzerland', 'Syria',
  'Taiwan', 'Tajikistan', 'Tanzania', 'Thailand', 'Timor-Leste', 'Togo', 'Tonga', 'Trinidad & Tobago',
  'Tunisia', 'Turkey', 'Turkmenistan', 'Tuvalu', 'Uganda', 'Ukraine', 'United Arab Emirates',
  'United Kingdom', 'United States', 'Uruguay', 'Uzbekistan', 'Vanuatu', 'Vatican City', 'Venezuela',
  'Vietnam', 'Yemen', 'Zambia', 'Zimbabwe'
];

type Step = 'personal' | 'location' | 'security';

export default function RegisterPage() {
  const [currentStep, setCurrentStep] = useState<Step>('personal');
  const [formData, setFormData] = useState({
    username: '',
    fullName: '',
    email: '',
    phone: '',
    country: '',
    password: '',
    confirmPassword: '',
    mathAnswer: '',
    agreeTerms: false,
  });
  const [passwordErrors, setPasswordErrors] = useState<string[]>([]);

  const validatePassword = (pwd: string) => {
    const errors: string[] = [];
    if (pwd.length < 8) errors.push('At least 8 characters long');
    if (!/[A-Z]/.test(pwd) || !/[a-z]/.test(pwd)) errors.push('Contains uppercase and lowercase letters');
    if (!/[0-9!@#$%^&*]/.test(pwd)) errors.push('Includes at least one number or special character');
    setPasswordErrors(errors);
    return errors.length === 0;
  };

  const handleInputChange = (field: keyof typeof formData, value: string | boolean) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (field === 'password') {
      validatePassword(value as string);
    }
  };

  const handleNext = () => {
    if (currentStep === 'personal') {
      if (!formData.username || !formData.fullName || !formData.email || !formData.phone) {
        alert('Please fill in all personal information fields');
        return;
      }
      setCurrentStep('location');
    } else if (currentStep === 'location') {
      if (!formData.country) {
        alert('Please select your country');
        return;
      }
      setCurrentStep('security');
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.agreeTerms) {
      alert('Please agree to the terms and conditions');
      return;
    }
    
    if (formData.password !== formData.confirmPassword) {
      alert('Passwords do not match');
      return;
    }
    
    if (passwordErrors.length > 0) {
      alert('Password does not meet requirements');
      return;
    }

    const mathAnswer = parseInt(formData.mathAnswer);
    if (mathAnswer !== 9) {
      alert('Math verification is incorrect');
      return;
    }

    console.log('[v0] Registration submitted:', {
      username: formData.username,
      email: formData.email,
      country: formData.country,
    });
  };

  const stepNumber = currentStep === 'personal' ? 1 : currentStep === 'location' ? 2 : 3;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 flex items-center justify-center p-4">
      {/* Background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 right-20 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 left-20 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl"></div>
      </div>

      {/* Main card */}
      <div className="relative w-full max-w-2xl">
        <div className="bg-slate-900/50 border border-slate-700/50 rounded-2xl p-8 backdrop-blur-sm">
          {/* Logo */}
          <div className="text-center mb-8">
            <div className="inline-block bg-gradient-to-br from-amber-400 to-amber-600 p-3 rounded-lg mb-4">
              <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm3.5-9c.83 0 1.5-.67 1.5-1.5S16.33 8 15.5 8 14 8.67 14 9.5s.67 1.5 1.5 1.5zm-7 0c.83 0 1.5-.67 1.5-1.5S9.33 8 8.5 8 7 8.67 7 9.5 7.67 11 8.5 11zm3.5 6.5c2.33 0 4.31-1.46 5.11-3.5H6.89c.8 2.04 2.78 3.5 5.11 3.5z"/>
              </svg>
            </div>
          </div>

          {/* Heading */}
          <h1 className="text-3xl font-bold text-center text-white mb-2">
            Join <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">Titan Partners and Co</span>
          </h1>
          <p className="text-center text-slate-400 text-sm mb-8">Start your professional trading journey</p>

          {/* Community Badge */}
          <div className="flex justify-center mb-8">
            <div className="flex items-center gap-2 bg-slate-800/50 border border-slate-700 rounded-lg px-4 py-2">
              <Users size={16} className="text-blue-400" />
              <span className="text-sm font-semibold text-blue-400">1M+ Traders</span>
              <span className="text-slate-400">Community</span>
            </div>
          </div>

          {/* Step Indicator */}
          <div className="flex justify-center gap-6 mb-8">
            {(['personal', 'location', 'security'] as const).map((step, idx) => (
              <div key={step} className="flex flex-col items-center">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold transition ${
                  stepNumber > idx + 1
                    ? 'bg-green-500/20 text-green-400 border border-green-500/50'
                    : stepNumber === idx + 1
                    ? 'bg-blue-500 text-white border border-blue-600'
                    : 'bg-slate-800 text-slate-500 border border-slate-700'
                }`}>
                  {idx + 1}
                </div>
                <div className="text-xs font-semibold text-white mt-2 capitalize text-center">
                  {step}
                </div>
                <div className="text-xs text-slate-500 mt-1 capitalize text-center">
                  {step === 'personal' && 'Basic details'}
                  {step === 'location' && 'Regional settings'}
                  {step === 'security' && 'Account protection'}
                </div>
              </div>
            ))}
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* STEP 1: Personal Information */}
            {currentStep === 'personal' && (
              <div className="space-y-6">
                <div className="bg-slate-800/30 border border-blue-500/30 rounded-lg p-4 flex items-start gap-3 mb-6">
                  <User className="w-5 h-5 text-blue-400 mt-0.5 flex-shrink-0" />
                  <div>
                    <h2 className="font-semibold text-white mb-1">Personal Information</h2>
                    <p className="text-slate-400 text-sm">Create your trading profile</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-white mb-2">
                      Trading Username <span className="text-red-400">*</span>
                    </label>
                    <input
                      type="text"
                      value={formData.username}
                      onChange={(e) => handleInputChange('username', e.target.value)}
                      placeholder="Choose username"
                      className="w-full bg-slate-800/50 border border-slate-600 rounded-lg px-4 py-3 pl-10 text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-white mb-2">
                      Full Name <span className="text-red-400">*</span>
                    </label>
                    <input
                      type="text"
                      value={formData.fullName}
                      onChange={(e) => handleInputChange('fullName', e.target.value)}
                      placeholder="Enter full name"
                      className="w-full bg-slate-800/50 border border-slate-600 rounded-lg px-4 py-3 pl-10 text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-white mb-2">
                      Email Address <span className="text-red-400">*</span>
                    </label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => handleInputChange('email', e.target.value)}
                      placeholder="your.email@example.com"
                      className="w-full bg-slate-800/50 border border-slate-600 rounded-lg px-4 py-3 pl-10 text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-white mb-2">
                      Phone Number <span className="text-red-400">*</span>
                    </label>
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => handleInputChange('phone', e.target.value)}
                      placeholder="+1 (555) 123-4567"
                      className="w-full bg-slate-800/50 border border-slate-600 rounded-lg px-4 py-3 pl-10 text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* STEP 2: Location */}
            {currentStep === 'location' && (
              <div className="space-y-6">
                <div className="bg-slate-800/30 border border-blue-500/30 rounded-lg p-4 flex items-start gap-3 mb-6">
                  <Globe className="w-5 h-5 text-blue-400 mt-0.5 flex-shrink-0" />
                  <div>
                    <h2 className="font-semibold text-white mb-1">Location</h2>
                    <p className="text-slate-400 text-sm">Set your regional trading preferences</p>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-white mb-2">
                    Country <span className="text-red-400">*</span>
                  </label>
                  <select
                    value={formData.country}
                    onChange={(e) => handleInputChange('country', e.target.value)}
                    className="w-full bg-slate-800/50 border border-slate-600 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition"
                  >
                    <option value="">Select your country</option>
                    {COUNTRIES.map(country => (
                      <option key={country} value={country}>{country}</option>
                    ))}
                  </select>
                </div>

                <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-4 mt-6">
                  <p className="text-slate-300 text-sm">
                    <span className="font-semibold text-blue-400">Your location</span> helps us provide region-specific features, compliance, and optimal server connections for faster trading execution.
                  </p>
                </div>
              </div>
            )}

            {/* STEP 3: Security */}
            {currentStep === 'security' && (
              <div className="space-y-6">
                <div className="bg-slate-800/30 border border-blue-500/30 rounded-lg p-4 flex items-start gap-3 mb-6">
                  <Lock className="w-5 h-5 text-blue-400 mt-0.5 flex-shrink-0" />
                  <div>
                    <h2 className="font-semibold text-white mb-1">Account Security</h2>
                    <p className="text-slate-400 text-sm">Secure your trading account</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-white mb-2">
                      Password <span className="text-red-400">*</span>
                    </label>
                    <input
                      type="password"
                      value={formData.password}
                      onChange={(e) => handleInputChange('password', e.target.value)}
                      placeholder="Create password"
                      className="w-full bg-slate-800/50 border border-slate-600 rounded-lg px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-white mb-2">
                      Confirm Password <span className="text-red-400">*</span>
                    </label>
                    <input
                      type="password"
                      value={formData.confirmPassword}
                      onChange={(e) => handleInputChange('confirmPassword', e.target.value)}
                      placeholder="Confirm password"
                      className="w-full bg-slate-800/50 border border-slate-600 rounded-lg px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition"
                    />
                  </div>
                </div>

                {/* Math Verification */}
                <div>
                  <label className="block text-sm font-semibold text-white mb-2">
                    Simple Math Verification <span className="text-red-400">*</span>
                  </label>
                  <p className="text-slate-400 text-sm mb-3">
                    What is the answer to this simple math?
                  </p>
                  <div className="flex gap-3 items-center">
                    <div className="bg-slate-800/50 border border-slate-600 rounded-lg px-4 py-3 text-white font-semibold">
                      2 + 7 = ?
                    </div>
                    <input
                      type="number"
                      value={formData.mathAnswer}
                      onChange={(e) => handleInputChange('mathAnswer', e.target.value)}
                      placeholder="Answer"
                      className="flex-1 bg-slate-800/50 border border-slate-600 rounded-lg px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition"
                    />
                  </div>
                  <p className="text-slate-400 text-xs mt-2">
                    Just solve this simple math problem to verify you&apos;re human. Much easier than typing random codes!
                  </p>
                </div>

                {/* Password Requirements */}
                <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-4">
                  <p className="text-white font-semibold text-sm mb-3">Password Requirements:</p>
                  <ul className="space-y-2">
                    {[
                      'At least 8 characters long',
                      'Contains uppercase and lowercase letters',
                      'Includes at least one number or special character'
                    ].map((req, idx) => (
                      <li key={idx} className={`text-sm flex items-center gap-2 ${
                        passwordErrors.includes(req) ? 'text-red-400' : 'text-green-400'
                      }`}>
                        <svg className={`w-4 h-4 ${passwordErrors.includes(req) ? 'opacity-50' : ''}`} fill="currentColor" viewBox="0 0 24 24">
                          <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41L9 16.17z"/>
                        </svg>
                        {req}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Terms */}
                <div className="space-y-3">
                  <label className="flex items-start gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={formData.agreeTerms}
                      onChange={(e) => handleInputChange('agreeTerms', e.target.checked)}
                      className="w-4 h-4 mt-1 bg-slate-800 border border-slate-600 rounded cursor-pointer accent-blue-500"
                    />
                    <span className="text-sm text-slate-400">
                      I agree to Titan Partners and Co&apos;s <span className="text-blue-400">Terms and Conditions</span> and acknowledge that I have read and understood the <span className="text-blue-400">Privacy Policy</span>
                    </span>
                  </label>
                  <p className="text-xs text-slate-500 ml-7">
                    By creating an account, you confirm that you are at least 18 years old and agree to receive trading updates and market insights.
                  </p>
                </div>
              </div>
            )}

            {/* Navigation Buttons */}
            <div className="flex gap-4 mt-8 pt-6 border-t border-slate-700/50">
              {currentStep !== 'personal' && (
                <button
                  type="button"
                  onClick={() => {
                    if (currentStep === 'location') setCurrentStep('personal');
                    else setCurrentStep('location');
                  }}
                  className="px-6 py-3 border border-slate-600 text-white rounded-lg hover:bg-slate-800 transition"
                >
                  Previous Step
                </button>
              )}
              
              {currentStep !== 'security' ? (
                <button
                  type="button"
                  onClick={handleNext}
                  className="flex-1 bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white font-semibold py-3 rounded-lg transition flex items-center justify-center gap-2"
                >
                  <span>Continue</span>
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </button>
              ) : (
                <button
                  type="submit"
                  className="flex-1 bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white font-semibold py-3 rounded-lg transition flex items-center justify-center gap-2"
                >
                  <span>Create Trading Account</span>
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </button>
              )}
            </div>

            {/* Sign In Link */}
            <p className="text-center text-slate-400 text-sm">
              Already have an account?{' '}
              <Link href="/login" className="text-blue-400 hover:text-blue-300 font-semibold transition">
                Sign in here
              </Link>
            </p>
          </form>

          {/* Security Footer */}
          <div className="mt-6 pt-6 border-t border-slate-700/50 flex gap-4 justify-center text-xs text-slate-500">
            <div className="flex items-center gap-1">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4z"/>
              </svg>
              <span>SSL Secured</span>
            </div>
            <div className="flex items-center gap-1">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41L9 16.17z"/>
              </svg>
              <span>256-bit Encryption</span>
            </div>
            <div className="flex items-center gap-1">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41L9 16.17z"/>
              </svg>
              <span>Regulated Platform</span>
            </div>
          </div>

          {/* Copyright */}
          <p className="text-center text-slate-600 text-xs mt-4">
            © 2026 Titan Partners and Co. All rights reserved. | Licensed and regulated trading platform.
          </p>
        </div>
      </div>
    </div>
  );
}

import { Users } from 'lucide-react';
