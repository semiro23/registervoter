import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const RegisterChoice = () => {
  const [selectedType, setSelectedType] = useState('');

  const registrationTypes = [
    {
      id: 'voter',
      title: 'Register as Voter',
      icon: '🗳️',
      description: 'Join the democratic process and cast your vote in elections',
      features: [
        'Create your voter profile',
        'Verify your eligibility',
        'Access to all elections',
        'Track your voting history',
        'Receive election notifications'
      ],
      color: 'primary',
      link: '/register/voter'
    },
    {
      id: 'candidate',
      title: 'Register as Candidate',
      icon: '👤',
      description: 'Run for office and manage your campaign effectively',
      features: [
        'Create candidate profile',
        'Manage campaign information',
        'Track election results',
        'Communicate with voters',
        'Access campaign analytics'
      ],
      color: 'accent',
      link: '/register/candidate'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-primary-100">
      {/* Navigation Header */}
      <nav className="bg-white shadow-sm border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <div className="w-10 h-10 mr-3">
                <img src="/logo.svg" alt="SAAC Election Logo" className="w-full h-full" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-primary-800">SAAC Election System</h1>
                <p className="text-xs text-primary-600">Executive Board</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <Link
                to="/login"
                className="text-primary-600 hover:text-primary-800 font-medium transition-colors"
              >
                Login
              </Link>
              <Link
                to="/"
                className="text-neutral-600 hover:text-primary-600 transition-colors"
              >
                Home
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="w-24 h-24 mx-auto mb-6">
            <img src="/logo.svg" alt="SAAC Election Logo" className="w-full h-full" />
          </div>
          <h1 className="text-4xl font-bold text-primary-800 mb-4">
            Choose Your Registration Type
          </h1>
          <p className="text-xl text-neutral-600 max-w-2xl mx-auto">
            Select the type of account that best fits your role in the election process
          </p>
        </div>

        {/* Registration Options */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {registrationTypes.map((type) => (
            <div
              key={type.id}
              className={`relative bg-white rounded-xl shadow-lg border-2 transition-all duration-300 hover:shadow-xl cursor-pointer ${
                selectedType === type.id
                  ? 'border-primary-500 shadow-primary-100'
                  : 'border-neutral-200 hover:border-primary-300'
              }`}
              onClick={() => setSelectedType(type.id)}
            >
              {/* Header */}
              <div className={`p-8 border-b border-neutral-100 ${
                selectedType === type.id ? 'bg-primary-50' : 'bg-white'
              }`}>
                <div className="flex items-center mb-4">
                  <div className="text-4xl mr-4">{type.icon}</div>
                  <div>
                    <h2 className="text-2xl font-bold text-primary-800">{type.title}</h2>
                    <p className="text-neutral-600 mt-1">{type.description}</p>
                  </div>
                </div>
              </div>

              {/* Features */}
              <div className="p-8">
                <h3 className="text-lg font-semibold text-primary-800 mb-4">What you'll get:</h3>
                <ul className="space-y-3">
                  {type.features.map((feature, index) => (
                    <li key={index} className="flex items-center">
                      <div className="w-5 h-5 bg-primary-100 rounded-full flex items-center justify-center mr-3">
                        <svg className="w-3 h-3 text-primary-600" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                      </div>
                      <span className="text-neutral-700">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Selection Indicator */}
              {selectedType === type.id && (
                <div className="absolute top-4 right-4 w-6 h-6 bg-primary-600 rounded-full flex items-center justify-center">
                  <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Action Buttons */}
        <div className="text-center space-y-4">
          {selectedType && (
            <Link
              to={registrationTypes.find(t => t.id === selectedType)?.link}
              className="inline-block bg-primary-600 text-white px-8 py-3 rounded-lg text-lg font-semibold hover:bg-primary-700 transition-colors shadow-lg"
            >
              Continue with {selectedType === 'voter' ? 'Voter' : 'Candidate'} Registration
            </Link>
          )}
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/login"
              className="text-primary-600 hover:text-primary-800 font-medium transition-colors"
            >
              Already have an account? Sign in
            </Link>
            <span className="text-neutral-400">|</span>
            <Link
              to="/"
              className="text-neutral-600 hover:text-primary-600 transition-colors"
            >
              Back to Home
            </Link>
          </div>
        </div>

        {/* Information Section */}
        <div className="mt-16 bg-white rounded-lg shadow-sm border border-neutral-200 p-8">
          <h2 className="text-2xl font-bold text-primary-800 mb-6 text-center">
            Need Help Choosing?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-lg font-semibold text-primary-800 mb-3">Voter Registration</h3>
              <p className="text-neutral-600 mb-4">
                Choose this option if you want to participate in elections by casting votes. 
                You'll need to provide personal information and verify your eligibility.
              </p>
              <ul className="text-sm text-neutral-600 space-y-1">
                <li>• Must be 18 years or older</li>
                <li>• Must be a US citizen</li>
                <li>• Must meet residency requirements</li>
                <li>• No felony convictions</li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-primary-800 mb-3">Candidate Registration</h3>
              <p className="text-neutral-600 mb-4">
                Choose this option if you want to run for office. You'll need to provide 
                campaign information and meet additional eligibility requirements.
              </p>
              <ul className="text-sm text-neutral-600 space-y-1">
                <li>• Must meet voter eligibility requirements</li>
                <li>• Must submit campaign documentation</li>
                <li>• Must comply with campaign finance laws</li>
                <li>• Must meet office-specific requirements</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RegisterChoice;

