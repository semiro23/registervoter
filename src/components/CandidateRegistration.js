import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const CandidateRegistration = () => {
  const [formData, setFormData] = useState({
    // Personal Information
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    dateOfBirth: '',
    ssn: '',
    
    // Address Information
    address: '',
    city: '',
    state: '',
    zipCode: '',
    
    // Campaign Information
    party: '',
    office: '',
    district: '',
    campaignWebsite: '',
    campaignEmail: '',
    campaignPhone: '',
    
    // Eligibility
    citizenship: false,
    felony: false,
    mentalCapacity: false,
    ageRequirement: false,
    residencyRequirement: false,
    
    // Campaign Finance
    hasCampaignCommittee: false,
    committeeName: '',
    committeeAddress: '',
    committeePhone: '',
    
    // Documentation
    hasPhoto: false,
    hasBiography: false,
    hasPlatform: false,
    
    // Terms
    agreeToTerms: false,
    agreeToCampaignLaws: false
  });

  const [errors, setErrors] = useState({});
  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const steps = [
    { id: 1, name: 'Personal Info', icon: '👤' },
    { id: 2, name: 'Campaign Info', icon: '🏛️' },
    { id: 3, name: 'Eligibility', icon: '✅' },
    { id: 4, name: 'Documentation', icon: '📄' },
    { id: 5, name: 'Review', icon: '📋' }
  ];

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
    
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateStep = (step) => {
    const newErrors = {};

    switch (step) {
      case 1:
        if (!formData.firstName.trim()) newErrors.firstName = 'First name is required';
        if (!formData.lastName.trim()) newErrors.lastName = 'Last name is required';
        if (!formData.email.trim()) {
          newErrors.email = 'Email is required';
        } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
          newErrors.email = 'Email is invalid';
        }
        if (!formData.phone.trim()) newErrors.phone = 'Phone number is required';
        if (!formData.dateOfBirth) newErrors.dateOfBirth = 'Date of birth is required';
        if (!formData.ssn.trim()) newErrors.ssn = 'SSN is required';
        if (!formData.address.trim()) newErrors.address = 'Address is required';
        if (!formData.city.trim()) newErrors.city = 'City is required';
        if (!formData.state.trim()) newErrors.state = 'State is required';
        if (!formData.zipCode.trim()) newErrors.zipCode = 'ZIP code is required';
        break;
      
      case 2:
        if (!formData.party.trim()) newErrors.party = 'Party affiliation is required';
        if (!formData.office.trim()) newErrors.office = 'Office sought is required';
        if (!formData.district.trim()) newErrors.district = 'District is required';
        break;
      
      case 3:
        if (!formData.citizenship) newErrors.citizenship = 'Must be a US citizen';
        if (formData.felony) newErrors.felony = 'Cannot run if convicted of a felony';
        if (!formData.mentalCapacity) newErrors.mentalCapacity = 'Must have mental capacity';
        if (!formData.ageRequirement) newErrors.ageRequirement = 'Must meet age requirements';
        if (!formData.residencyRequirement) newErrors.residencyRequirement = 'Must meet residency requirements';
        break;
      
      case 4:
        if (!formData.hasPhoto) newErrors.hasPhoto = 'Campaign photo is required';
        if (!formData.hasBiography) newErrors.hasBiography = 'Biography is required';
        if (!formData.hasPlatform) newErrors.hasPlatform = 'Platform statement is required';
        break;
      
      case 5:
        if (!formData.agreeToTerms) newErrors.agreeToTerms = 'Must agree to terms';
        if (!formData.agreeToCampaignLaws) newErrors.agreeToCampaignLaws = 'Must agree to campaign laws';
        break;
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const nextStep = () => {
    if (validateStep(currentStep)) {
      setCurrentStep(prev => Math.min(prev + 1, 5));
    }
  };

  const prevStep = () => {
    setCurrentStep(prev => Math.max(prev - 1, 1));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateStep(5)) {
      console.log('Candidate registration:', formData);
      setIsSubmitted(true);
    }
  };

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-primary-100 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-md w-full text-center">
          <div className="bg-white rounded-lg shadow-xl p-8 border border-neutral-200">
            <div className="w-16 h-16 bg-success-500 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h2 className="text-2xl font-bold text-primary-800 mb-2">Registration Successful!</h2>
            <p className="text-neutral-600 mb-6">
              Your candidate registration has been submitted. Our team will review your application and contact you within 3-5 business days.
            </p>
            <div className="space-y-3">
              <Link
                to="/login"
                className="block w-full bg-primary-600 text-white px-6 py-2 rounded-lg hover:bg-primary-700 transition-colors"
              >
                Sign In
              </Link>
              <Link
                to="/"
                className="block w-full border border-neutral-300 text-neutral-700 px-6 py-2 rounded-lg hover:bg-neutral-50 transition-colors"
              >
                Back to Home
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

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
                to="/register"
                className="text-neutral-600 hover:text-primary-600 transition-colors"
              >
                Back to Registration
              </Link>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Progress Steps */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            {steps.map((step, index) => (
              <div key={step.id} className="flex items-center">
                <div className={`flex items-center justify-center w-10 h-10 rounded-full border-2 ${
                  currentStep >= step.id
                    ? 'bg-primary-600 border-primary-600 text-white'
                    : 'border-neutral-300 text-neutral-500'
                }`}>
                  {currentStep > step.id ? (
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  ) : (
                    <span className="text-sm">{step.icon}</span>
                  )}
                </div>
                <span className={`ml-2 text-sm font-medium ${
                  currentStep >= step.id ? 'text-primary-600' : 'text-neutral-500'
                }`}>
                  {step.name}
                </span>
                {index < steps.length - 1 && (
                  <div className={`w-16 h-0.5 mx-4 ${
                    currentStep > step.id ? 'bg-primary-600' : 'bg-neutral-300'
                  }`} />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Form */}
        <div className="bg-white rounded-lg shadow-sm border border-neutral-200 p-8">
          <form onSubmit={handleSubmit}>
            {/* Step 1: Personal Information */}
            {currentStep === 1 && (
              <div className="space-y-6">
                <div className="text-center mb-8">
                  <h2 className="text-2xl font-bold text-primary-800">Personal Information</h2>
                  <p className="text-neutral-600">Please provide your basic personal details</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-neutral-700 mb-2">
                      First Name *
                    </label>
                    <input
                      type="text"
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleChange}
                      className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 ${
                        errors.firstName ? 'border-danger-500' : 'border-neutral-300'
                      }`}
                    />
                    {errors.firstName && <p className="text-danger-500 text-sm mt-1">{errors.firstName}</p>}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-neutral-700 mb-2">
                      Last Name *
                    </label>
                    <input
                      type="text"
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleChange}
                      className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 ${
                        errors.lastName ? 'border-danger-500' : 'border-neutral-300'
                      }`}
                    />
                    {errors.lastName && <p className="text-danger-500 text-sm mt-1">{errors.lastName}</p>}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-neutral-700 mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 ${
                        errors.email ? 'border-danger-500' : 'border-neutral-300'
                      }`}
                    />
                    {errors.email && <p className="text-danger-500 text-sm mt-1">{errors.email}</p>}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-neutral-700 mb-2">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 ${
                        errors.phone ? 'border-danger-500' : 'border-neutral-300'
                      }`}
                    />
                    {errors.phone && <p className="text-danger-500 text-sm mt-1">{errors.phone}</p>}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-neutral-700 mb-2">
                      Date of Birth *
                    </label>
                    <input
                      type="date"
                      name="dateOfBirth"
                      value={formData.dateOfBirth}
                      onChange={handleChange}
                      className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 ${
                        errors.dateOfBirth ? 'border-danger-500' : 'border-neutral-300'
                      }`}
                    />
                    {errors.dateOfBirth && <p className="text-danger-500 text-sm mt-1">{errors.dateOfBirth}</p>}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-neutral-700 mb-2">
                      Social Security Number *
                    </label>
                    <input
                      type="text"
                      name="ssn"
                      value={formData.ssn}
                      onChange={handleChange}
                      placeholder="XXX-XX-XXXX"
                      className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 ${
                        errors.ssn ? 'border-danger-500' : 'border-neutral-300'
                      }`}
                    />
                    {errors.ssn && <p className="text-danger-500 text-sm mt-1">{errors.ssn}</p>}
                  </div>
                </div>

                <div className="border-t border-neutral-200 pt-6">
                  <h3 className="text-lg font-semibold text-primary-800 mb-4">Address Information</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="md:col-span-2">
                      <label className="block text-sm font-medium text-neutral-700 mb-2">
                        Street Address *
                      </label>
                      <input
                        type="text"
                        name="address"
                        value={formData.address}
                        onChange={handleChange}
                        className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 ${
                          errors.address ? 'border-danger-500' : 'border-neutral-300'
                        }`}
                      />
                      {errors.address && <p className="text-danger-500 text-sm mt-1">{errors.address}</p>}
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-neutral-700 mb-2">
                        City *
                      </label>
                      <input
                        type="text"
                        name="city"
                        value={formData.city}
                        onChange={handleChange}
                        className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 ${
                          errors.city ? 'border-danger-500' : 'border-neutral-300'
                        }`}
                      />
                      {errors.city && <p className="text-danger-500 text-sm mt-1">{errors.city}</p>}
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-neutral-700 mb-2">
                        State *
                      </label>
                      <select
                        name="state"
                        value={formData.state}
                        onChange={handleChange}
                        className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 ${
                          errors.state ? 'border-danger-500' : 'border-neutral-300'
                        }`}
                      >
                        <option value="">Select State</option>
                        <option value="AL">Alabama</option>
                        <option value="AK">Alaska</option>
                        <option value="AZ">Arizona</option>
                        <option value="AR">Arkansas</option>
                        <option value="CA">California</option>
                        <option value="CO">Colorado</option>
                        <option value="CT">Connecticut</option>
                        <option value="DE">Delaware</option>
                        <option value="FL">Florida</option>
                        <option value="GA">Georgia</option>
                        <option value="HI">Hawaii</option>
                        <option value="ID">Idaho</option>
                        <option value="IL">Illinois</option>
                        <option value="IN">Indiana</option>
                        <option value="IA">Iowa</option>
                        <option value="KS">Kansas</option>
                        <option value="KY">Kentucky</option>
                        <option value="LA">Louisiana</option>
                        <option value="ME">Maine</option>
                        <option value="MD">Maryland</option>
                        <option value="MA">Massachusetts</option>
                        <option value="MI">Michigan</option>
                        <option value="MN">Minnesota</option>
                        <option value="MS">Mississippi</option>
                        <option value="MO">Missouri</option>
                        <option value="MT">Montana</option>
                        <option value="NE">Nebraska</option>
                        <option value="NV">Nevada</option>
                        <option value="NH">New Hampshire</option>
                        <option value="NJ">New Jersey</option>
                        <option value="NM">New Mexico</option>
                        <option value="NY">New York</option>
                        <option value="NC">North Carolina</option>
                        <option value="ND">North Dakota</option>
                        <option value="OH">Ohio</option>
                        <option value="OK">Oklahoma</option>
                        <option value="OR">Oregon</option>
                        <option value="PA">Pennsylvania</option>
                        <option value="RI">Rhode Island</option>
                        <option value="SC">South Carolina</option>
                        <option value="SD">South Dakota</option>
                        <option value="TN">Tennessee</option>
                        <option value="TX">Texas</option>
                        <option value="UT">Utah</option>
                        <option value="VT">Vermont</option>
                        <option value="VA">Virginia</option>
                        <option value="WA">Washington</option>
                        <option value="WV">West Virginia</option>
                        <option value="WI">Wisconsin</option>
                        <option value="WY">Wyoming</option>
                      </select>
                      {errors.state && <p className="text-danger-500 text-sm mt-1">{errors.state}</p>}
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-neutral-700 mb-2">
                        ZIP Code *
                      </label>
                      <input
                        type="text"
                        name="zipCode"
                        value={formData.zipCode}
                        onChange={handleChange}
                        className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 ${
                          errors.zipCode ? 'border-danger-500' : 'border-neutral-300'
                        }`}
                      />
                      {errors.zipCode && <p className="text-danger-500 text-sm mt-1">{errors.zipCode}</p>}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Step 2: Campaign Information */}
            {currentStep === 2 && (
              <div className="space-y-6">
                <div className="text-center mb-8">
                  <h2 className="text-2xl font-bold text-primary-800">Campaign Information</h2>
                  <p className="text-neutral-600">Tell us about your campaign</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-neutral-700 mb-2">
                      Political Party *
                    </label>
                    <select
                      name="party"
                      value={formData.party}
                      onChange={handleChange}
                      className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 ${
                        errors.party ? 'border-danger-500' : 'border-neutral-300'
                      }`}
                    >
                      <option value="">Select Party</option>
                      <option value="democratic">Democratic Party</option>
                      <option value="republican">Republican Party</option>
                      <option value="independent">Independent</option>
                      <option value="green">Green Party</option>
                      <option value="libertarian">Libertarian Party</option>
                      <option value="other">Other</option>
                    </select>
                    {errors.party && <p className="text-danger-500 text-sm mt-1">{errors.party}</p>}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-neutral-700 mb-2">
                      Office Sought *
                    </label>
                    <input
                      type="text"
                      name="office"
                      value={formData.office}
                      onChange={handleChange}
                      placeholder="e.g., President, Senator, Governor"
                      className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 ${
                        errors.office ? 'border-danger-500' : 'border-neutral-300'
                      }`}
                    />
                    {errors.office && <p className="text-danger-500 text-sm mt-1">{errors.office}</p>}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-neutral-700 mb-2">
                      District *
                    </label>
                    <input
                      type="text"
                      name="district"
                      value={formData.district}
                      onChange={handleChange}
                      placeholder="e.g., District 1, Statewide"
                      className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 ${
                        errors.district ? 'border-danger-500' : 'border-neutral-300'
                      }`}
                    />
                    {errors.district && <p className="text-danger-500 text-sm mt-1">{errors.district}</p>}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-neutral-700 mb-2">
                      Campaign Website
                    </label>
                    <input
                      type="url"
                      name="campaignWebsite"
                      value={formData.campaignWebsite}
                      onChange={handleChange}
                      placeholder="https://yourcampaign.com"
                      className="w-full px-3 py-2 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-neutral-700 mb-2">
                      Campaign Email
                    </label>
                    <input
                      type="email"
                      name="campaignEmail"
                      value={formData.campaignEmail}
                      onChange={handleChange}
                      placeholder="campaign@example.com"
                      className="w-full px-3 py-2 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-neutral-700 mb-2">
                      Campaign Phone
                    </label>
                    <input
                      type="tel"
                      name="campaignPhone"
                      value={formData.campaignPhone}
                      onChange={handleChange}
                      placeholder="(555) 123-4567"
                      className="w-full px-3 py-2 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Step 3: Eligibility */}
            {currentStep === 3 && (
              <div className="space-y-6">
                <div className="text-center mb-8">
                  <h2 className="text-2xl font-bold text-primary-800">Eligibility Verification</h2>
                  <p className="text-neutral-600">Please confirm your eligibility to run for office</p>
                </div>

                <div className="space-y-4">
                  <div className="flex items-start space-x-3">
                    <input
                      type="checkbox"
                      name="citizenship"
                      checked={formData.citizenship}
                      onChange={handleChange}
                      className="mt-1 h-4 w-4 text-primary-600 focus:ring-primary-500 border-neutral-300 rounded"
                    />
                    <div>
                      <label className="text-sm font-medium text-neutral-700">
                        I am a United States citizen *
                      </label>
                      {errors.citizenship && <p className="text-danger-500 text-sm mt-1">{errors.citizenship}</p>}
                    </div>
                  </div>

                  <div className="flex items-start space-x-3">
                    <input
                      type="checkbox"
                      name="felony"
                      checked={formData.felony}
                      onChange={handleChange}
                      className="mt-1 h-4 w-4 text-primary-600 focus:ring-primary-500 border-neutral-300 rounded"
                    />
                    <div>
                      <label className="text-sm font-medium text-neutral-700">
                        I have been convicted of a felony
                      </label>
                      {errors.felony && <p className="text-danger-500 text-sm mt-1">{errors.felony}</p>}
                    </div>
                  </div>

                  <div className="flex items-start space-x-3">
                    <input
                      type="checkbox"
                      name="mentalCapacity"
                      checked={formData.mentalCapacity}
                      onChange={handleChange}
                      className="mt-1 h-4 w-4 text-primary-600 focus:ring-primary-500 border-neutral-300 rounded"
                    />
                    <div>
                      <label className="text-sm font-medium text-neutral-700">
                        I have the mental capacity to serve in office *
                      </label>
                      {errors.mentalCapacity && <p className="text-danger-500 text-sm mt-1">{errors.mentalCapacity}</p>}
                    </div>
                  </div>

                  <div className="flex items-start space-x-3">
                    <input
                      type="checkbox"
                      name="ageRequirement"
                      checked={formData.ageRequirement}
                      onChange={handleChange}
                      className="mt-1 h-4 w-4 text-primary-600 focus:ring-primary-500 border-neutral-300 rounded"
                    />
                    <div>
                      <label className="text-sm font-medium text-neutral-700">
                        I meet the minimum age requirement for this office *
                      </label>
                      {errors.ageRequirement && <p className="text-danger-500 text-sm mt-1">{errors.ageRequirement}</p>}
                    </div>
                  </div>

                  <div className="flex items-start space-x-3">
                    <input
                      type="checkbox"
                      name="residencyRequirement"
                      checked={formData.residencyRequirement}
                      onChange={handleChange}
                      className="mt-1 h-4 w-4 text-primary-600 focus:ring-primary-500 border-neutral-300 rounded"
                    />
                    <div>
                      <label className="text-sm font-medium text-neutral-700">
                        I meet the residency requirements for this office *
                      </label>
                      {errors.residencyRequirement && <p className="text-danger-500 text-sm mt-1">{errors.residencyRequirement}</p>}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Step 4: Documentation */}
            {currentStep === 4 && (
              <div className="space-y-6">
                <div className="text-center mb-8">
                  <h2 className="text-2xl font-bold text-primary-800">Required Documentation</h2>
                  <p className="text-neutral-600">Please confirm you have the required documents ready</p>
                </div>

                <div className="space-y-4">
                  <div className="flex items-start space-x-3">
                    <input
                      type="checkbox"
                      name="hasPhoto"
                      checked={formData.hasPhoto}
                      onChange={handleChange}
                      className="mt-1 h-4 w-4 text-primary-600 focus:ring-primary-500 border-neutral-300 rounded"
                    />
                    <div>
                      <label className="text-sm font-medium text-neutral-700">
                        I have a professional campaign photo ready *
                      </label>
                      {errors.hasPhoto && <p className="text-danger-500 text-sm mt-1">{errors.hasPhoto}</p>}
                    </div>
                  </div>

                  <div className="flex items-start space-x-3">
                    <input
                      type="checkbox"
                      name="hasBiography"
                      checked={formData.hasBiography}
                      onChange={handleChange}
                      className="mt-1 h-4 w-4 text-primary-600 focus:ring-primary-500 border-neutral-300 rounded"
                    />
                    <div>
                      <label className="text-sm font-medium text-neutral-700">
                        I have a campaign biography ready *
                      </label>
                      {errors.hasBiography && <p className="text-danger-500 text-sm mt-1">{errors.hasBiography}</p>}
                    </div>
                  </div>

                  <div className="flex items-start space-x-3">
                    <input
                      type="checkbox"
                      name="hasPlatform"
                      checked={formData.hasPlatform}
                      onChange={handleChange}
                      className="mt-1 h-4 w-4 text-primary-600 focus:ring-primary-500 border-neutral-300 rounded"
                    />
                    <div>
                      <label className="text-sm font-medium text-neutral-700">
                        I have a platform statement ready *
                      </label>
                      {errors.hasPlatform && <p className="text-danger-500 text-sm mt-1">{errors.hasPlatform}</p>}
                    </div>
                  </div>
                </div>

                <div className="bg-primary-50 p-4 rounded-lg border border-primary-200">
                  <h3 className="text-sm font-semibold text-primary-800 mb-2">Document Requirements:</h3>
                  <ul className="text-sm text-neutral-700 space-y-1">
                    <li>• Professional photo (headshot, high resolution)</li>
                    <li>• Biography (500 words max)</li>
                    <li>• Platform statement (1000 words max)</li>
                    <li>• Proof of citizenship</li>
                    <li>• Proof of residency</li>
                  </ul>
                </div>
              </div>
            )}

            {/* Step 5: Review and Submit */}
            {currentStep === 5 && (
              <div className="space-y-6">
                <div className="text-center mb-8">
                  <h2 className="text-2xl font-bold text-primary-800">Review and Submit</h2>
                  <p className="text-neutral-600">Please review your information and agree to the terms</p>
                </div>

                <div className="bg-neutral-50 p-6 rounded-lg border border-neutral-200">
                  <h3 className="text-lg font-semibold text-primary-800 mb-4">Registration Summary</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                    <div>
                      <p><strong>Name:</strong> {formData.firstName} {formData.lastName}</p>
                      <p><strong>Email:</strong> {formData.email}</p>
                      <p><strong>Phone:</strong> {formData.phone}</p>
                      <p><strong>Party:</strong> {formData.party}</p>
                    </div>
                    <div>
                      <p><strong>Office:</strong> {formData.office}</p>
                      <p><strong>District:</strong> {formData.district}</p>
                      <p><strong>Address:</strong> {formData.address}</p>
                      <p><strong>City:</strong> {formData.city}, {formData.state} {formData.zipCode}</p>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex items-start space-x-3">
                    <input
                      type="checkbox"
                      name="agreeToTerms"
                      checked={formData.agreeToTerms}
                      onChange={handleChange}
                      className="mt-1 h-4 w-4 text-primary-600 focus:ring-primary-500 border-neutral-300 rounded"
                    />
                    <div>
                      <label className="text-sm font-medium text-neutral-700">
                        I agree to the terms and conditions of the SAAC Election System *
                      </label>
                      {errors.agreeToTerms && <p className="text-danger-500 text-sm mt-1">{errors.agreeToTerms}</p>}
                    </div>
                  </div>

                  <div className="flex items-start space-x-3">
                    <input
                      type="checkbox"
                      name="agreeToCampaignLaws"
                      checked={formData.agreeToCampaignLaws}
                      onChange={handleChange}
                      className="mt-1 h-4 w-4 text-primary-600 focus:ring-primary-500 border-neutral-300 rounded"
                    />
                    <div>
                      <label className="text-sm font-medium text-neutral-700">
                        I agree to comply with all applicable campaign finance and election laws *
                      </label>
                      {errors.agreeToCampaignLaws && <p className="text-danger-500 text-sm mt-1">{errors.agreeToCampaignLaws}</p>}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Navigation Buttons */}
            <div className="flex justify-between pt-8 border-t border-neutral-200">
              <button
                type="button"
                onClick={prevStep}
                disabled={currentStep === 1}
                className="px-6 py-2 border border-neutral-300 text-neutral-700 rounded-lg hover:bg-neutral-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Previous
              </button>
              
              {currentStep < 5 ? (
                <button
                  type="button"
                  onClick={nextStep}
                  className="px-6 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
                >
                  Next
                </button>
              ) : (
                <button
                  type="submit"
                  className="px-6 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
                >
                  Submit Registration
                </button>
              )}
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default CandidateRegistration;

