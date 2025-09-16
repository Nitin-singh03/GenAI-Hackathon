import React, { useState } from 'react';
import DocumentViewer from '../components/DocumentViewer';
import ChatSection from '../components/ChatSection';
import PreferencesPanel from '../components/PreferencesPanel';
import { Upload, Settings } from 'lucide-react';

function MainPage() {
  const [uploadedDocument, setUploadedDocument] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  // Check authentication on component mount
  React.useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      window.location.href = '/login';
    } else {
      setIsAuthenticated(true);
    }
  }, []);
  const [isPreferencesOpen, setIsPreferencesOpen] = useState(false);
  const [preferences, setPreferences] = useState({
    complexityLevel: 'college',
    readAloudEnabled: true
  });
  const [loading, setLoading] = useState(false);

  // Send file to backend
  const uploadToBackend = async (file) => {
    const formData = new FormData();
    formData.append('file', file);

    try {
      setLoading(true);
      const token = localStorage.getItem('token');
      const response = await fetch('http://localhost:4000/upload', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`
        },
        body: formData,
      });

      if (!response.ok) {
        throw new Error('Failed to upload file');
      }

      const result = await response.json();
      return result;
    } catch (error) {
      console.error('Error uploading file:', error);
      return null;
    } finally {
      setLoading(false);
    }
  };

  const handleFileUpload = async (event) => {
    const file = event.target.files[0];
    if (file) {
      // Send to backend
      const backendResponse = await uploadToBackend(file);

      if (backendResponse?.text) {
        setUploadedDocument({
          name: file.name,
          type: file.type,
          size: file.size,
          content: {
            fullSummary: backendResponse.text,
            language: "English",
            keyDates: {},
            parties: {},
            financialSummary: {},
            keyCovenants: {}
          }
        });
      } else {
        // fallback mock
        setUploadedDocument({
          name: file.name,
          type: file.type,
          size: file.size,
          content: {
            language: "English",
            keyDates: {
              startDate: "January 1, 2024",
              endDate: "December 31, 2024",
              leaseTerm: "12 months"
            },
            parties: {
              landlord: "Property Management LLC",
              tenant: "John Doe"
            },
            financialSummary: {
              monthlyRent: "$2,500",
              securityDeposit: "$2,500",
              annualEscalation: "3%"
            },
            keyCovenants: {
              useOfPremises: "Residential use only",
              sublettingClause: "Subletting requires written consent"
            },
            fullSummary: "This is a standard residential lease agreement with triple net lease obligations. The tenant is responsible for utilities, maintenance, and property taxes. The lease includes standard wear and tear provisions and requires 30-day notice for termination."
          }
        });
      }
    }
  };

  const handleDragOver = (event) => {
    event.preventDefault();
  };

  const handleDrop = (event) => {
    event.preventDefault();
    const files = event.dataTransfer.files;
    if (files.length > 0) {
      const file = files[0];
      handleFileUpload({ target: { files: [file] } });
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Document Simplifier</h1>
            <p className="text-gray-600 mt-1">Upload and analyze your legal documents</p>
          </div>
          <button
            onClick={() => setIsPreferencesOpen(true)}
            className="flex items-center gap-2 bg-white border border-gray-300 hover:border-gray-400 px-4 py-2 rounded-lg transition-colors duration-200"
          >
            <Settings className="w-4 h-4" />
            Preferences
          </button>
        </div>

        {!uploadedDocument ? (
          /* File Upload Section */
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8 text-center">
            <div
              className="border-2 border-dashed border-gray-300 hover:border-blue-400 rounded-lg p-12 transition-colors duration-200 cursor-pointer"
              onDragOver={handleDragOver}
              onDrop={handleDrop}
              onClick={() => document.getElementById('file-input').click()}
            >
              <Upload className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                {loading ? "Uploading..." : "Upload Your Legal Document"}
              </h3>
              <p className="text-gray-600 mb-4">
                Drag and drop your PDF or text file here, or click to browse
              </p>
              <div className="text-sm text-gray-500">
                Supports PDF, DOC, DOCX, and TXT files up to 10MB
              </div>
              <input
                id="file-input"
                type="file"
                accept=".pdf,.doc,.docx,.txt"
                onChange={handleFileUpload}
                className="hidden"
              />
            </div>
          </div>
        ) : (
          /* Document Analysis View */
          <div className="grid lg:grid-cols-2 gap-8">
            <DocumentViewer document={uploadedDocument} />
            <ChatSection 
              document={uploadedDocument} 
              preferences={preferences}
            />
          </div>
        )}

        {/* Preferences Panel */}
        {isPreferencesOpen && (
          <PreferencesPanel
            preferences={preferences}
            setPreferences={setPreferences}
            onClose={() => setIsPreferencesOpen(false)}
          />
        )}
      </div>
    </div>
  );
}

export default MainPage;