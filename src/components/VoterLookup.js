import React, { useState } from 'react';

const VoterLookup = () => {
  const [lookupData, setLookupData] = useState({
    firstName: '',
    lastName: '',
    dateOfBirth: '',
    ssn: ''
  });

  const [searchResults, setSearchResults] = useState(null);
  const [isSearching, setIsSearching] = useState(false);
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setLookupData(prev => ({
      ...prev,
      [name]: value
    }));
    
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateLookup = () => {
    const newErrors = {};

    if (!lookupData.firstName.trim()) newErrors.firstName = 'First name is required';
    if (!lookupData.lastName.trim()) newErrors.lastName = 'Last name is required';
    if (!lookupData.dateOfBirth) newErrors.dateOfBirth = 'Date of birth is required';
    
    if (!lookupData.ssn.trim()) {
      newErrors.ssn = 'SSN is required';
    } else if (!/^\d{3}-?\d{2}-?\d{4}$/.test(lookupData.ssn)) {
      newErrors.ssn = 'SSN must be in format XXX-XX-XXXX';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (validateLookup()) {
      setIsSearching(true);
      
      // Simulate API call
      setTimeout(() => {
        // Mock data - in real app this would come from backend
        const mockResults = {
          found: Math.random() > 0.3, // 70% chance of finding voter
          voter: {
            firstName: lookupData.firstName,
            lastName: lookupData.lastName,
            dateOfBirth: lookupData.dateOfBirth,
            registrationDate: '2024-01-15',
            status: 'Active',
            precinct: 'Precinct 123',
            pollingLocation: 'Community Center, 123 Main St',
            lastVoted: '2024-11-05'
          }
        };
        
        setSearchResults(mockResults);
        setIsSearching(false);
      }, 1500);
    }
  };

  const clearSearch = () => {
    setLookupData({
      firstName: '',
      lastName: '',
      dateOfBirth: '',
      ssn: ''
    });
    setSearchResults(null);
    setErrors({});
  };

  return (
    <div className="p-6">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">Voter Lookup</h1>
        <p className="text-gray-600">Check your voter registration status and information</p>
      </div>

      <form onSubmit={handleSearch} className="space-y-6">
        <div className="bg-gray-50 p-6 rounded-lg">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">Search Criteria</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                First Name *
              </label>
              <input
                type="text"
                name="firstName"
                value={lookupData.firstName}
                onChange={handleChange}
                className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 ${
                  errors.firstName ? 'border-danger-500' : 'border-gray-300'
                }`}
              />
              {errors.firstName && <p className="text-danger-500 text-sm mt-1">{errors.firstName}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Last Name *
              </label>
              <input
                type="text"
                name="lastName"
                value={lookupData.lastName}
                onChange={handleChange}
                className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 ${
                  errors.lastName ? 'border-danger-500' : 'border-gray-300'
                }`}
              />
              {errors.lastName && <p className="text-danger-500 text-sm mt-1">{errors.lastName}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Date of Birth *
              </label>
              <input
                type="date"
                name="dateOfBirth"
                value={lookupData.dateOfBirth}
                onChange={handleChange}
                className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 ${
                  errors.dateOfBirth ? 'border-danger-500' : 'border-gray-300'
                }`}
              />
              {errors.dateOfBirth && <p className="text-danger-500 text-sm mt-1">{errors.dateOfBirth}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Social Security Number *
              </label>
              <input
                type="text"
                name="ssn"
                value={lookupData.ssn}
                onChange={handleChange}
                placeholder="XXX-XX-XXXX"
                className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 ${
                  errors.ssn ? 'border-danger-500' : 'border-gray-300'
                }`}
              />
              {errors.ssn && <p className="text-danger-500 text-sm mt-1">{errors.ssn}</p>}
            </div>
          </div>
        </div>

        <div className="flex justify-end space-x-4">
          <button
            type="button"
            onClick={clearSearch}
            className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
          >
            Clear
          </button>
          <button
            type="submit"
            disabled={isSearching}
            className="px-6 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isSearching ? (
              <div className="flex items-center space-x-2">
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                <span>Searching...</span>
              </div>
            ) : (
              'Search Records'
            )}
          </button>
        </div>
      </form>

      {/* Search Results */}
      {searchResults && (
        <div className="mt-8">
          {searchResults.found ? (
            <div className="bg-success-50 border border-success-200 rounded-lg p-6">
              <div className="flex items-center mb-4">
                <div className="w-8 h-8 bg-success-500 rounded-full flex items-center justify-center mr-3">
                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="text-lg font-semibold text-success-800">Voter Found</h3>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h4 className="font-medium text-gray-800 mb-2">Personal Information</h4>
                  <div className="space-y-2 text-sm">
                    <div><span className="font-medium">Name:</span> {searchResults.voter.firstName} {searchResults.voter.lastName}</div>
                    <div><span className="font-medium">Date of Birth:</span> {searchResults.voter.dateOfBirth}</div>
                    <div><span className="font-medium">Registration Date:</span> {searchResults.voter.registrationDate}</div>
                  </div>
                </div>
                
                <div>
                  <h4 className="font-medium text-gray-800 mb-2">Voting Information</h4>
                  <div className="space-y-2 text-sm">
                    <div><span className="font-medium">Status:</span> <span className="text-success-600 font-medium">{searchResults.voter.status}</span></div>
                    <div><span className="font-medium">Precinct:</span> {searchResults.voter.precinct}</div>
                    <div><span className="font-medium">Last Voted:</span> {searchResults.voter.lastVoted}</div>
                  </div>
                </div>
              </div>
              
              <div className="mt-4 p-4 bg-blue-50 rounded-lg">
                <h4 className="font-medium text-blue-800 mb-2">Polling Location</h4>
                <p className="text-blue-700">{searchResults.voter.pollingLocation}</p>
              </div>
            </div>
          ) : (
            <div className="bg-danger-50 border border-danger-200 rounded-lg p-6">
              <div className="flex items-center mb-4">
                <div className="w-8 h-8 bg-danger-500 rounded-full flex items-center justify-center mr-3">
                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </div>
                <h3 className="text-lg font-semibold text-danger-800">Voter Not Found</h3>
              </div>
              <p className="text-danger-700">
                No voter registration found with the provided information. Please check your details or register to vote.
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default VoterLookup;
