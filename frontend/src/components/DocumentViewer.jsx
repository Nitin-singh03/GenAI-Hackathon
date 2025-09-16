import React, { useState } from 'react';
import { ChevronDown, ChevronUp, Calendar, Users, DollarSign, FileText, Download } from 'lucide-react';

function DocumentViewer({ document }) {
  const [expandedSections, setExpandedSections] = useState({
    summary: false
  });

  const toggleSection = (section) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }));
  };

  if (!document) return null;

  const { content } = document;

  const infoCards = [
    {
      title: 'Key Dates & Terms',
      icon: <Calendar className="w-5 h-5 text-blue-600" />,
      data: [
        { label: 'Start Date', value: content.keyDates.startDate },
        { label: 'End Date', value: content.keyDates.endDate },
        { label: 'Lease Term', value: content.keyDates.leaseTerm }
      ]
    },
    {
      title: 'Parties Involved',
      icon: <Users className="w-5 h-5 text-emerald-600" />,
      data: [
        { label: 'Landlord/Lessor', value: content.parties.landlord },
        { label: 'Tenant/Lessee', value: content.parties.tenant }
      ]
    },
    {
      title: 'Financial Summary',
      icon: <DollarSign className="w-5 h-5 text-green-600" />,
      data: [
        { label: 'Monthly Rent', value: content.financialSummary.monthlyRent },
        { label: 'Security Deposit', value: content.financialSummary.securityDeposit },
        { label: 'Annual Escalation', value: content.financialSummary.annualEscalation }
      ]
    },
    {
      title: 'Key Covenants & Restrictions',
      icon: <FileText className="w-5 h-5 text-purple-600" />,
      data: [
        { label: 'Use of Premises', value: content.keyCovenants.useOfPremises },
        { label: 'Subletting Clause', value: content.keyCovenants.sublettingClause }
      ]
    }
  ];

  return (
    <div className="space-y-6">
      {/* Document Header */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-bold text-gray-900">Document Overview</h2>
          <button className="flex items-center gap-2 text-blue-600 hover:text-blue-700 font-medium transition-colors duration-200">
            <Download className="w-4 h-4" />
            Export Summary
          </button>
        </div>
        
        <div className="bg-gray-50 rounded-lg p-4">
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <span className="font-medium text-gray-600">File Name:</span>
              <span className="text-gray-900 ml-2">{document.name}</span>
            </div>
            <div>
              <span className="font-medium text-gray-600">Language:</span>
              <span className="text-gray-900 ml-2">{content.language}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Information Cards */}
      <div className="space-y-4">
        {infoCards.map((card, index) => (
          <div key={index} className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
            <div className="bg-gray-50 px-6 py-4 border-b border-gray-200">
              <div className="flex items-center gap-3">
                {card.icon}
                <h3 className="text-lg font-semibold text-gray-900">{card.title}</h3>
              </div>
            </div>
            <div className="p-6">
              <div className="space-y-3">
                {card.data.map((item, itemIndex) => (
                  <div key={itemIndex} className="flex justify-between items-center py-2 border-b border-gray-100 last:border-b-0">
                    <span className="text-gray-600 font-medium">{item.label}:</span>
                    <span className="text-gray-900 font-semibold">{item.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}

        {/* Full Summary - Collapsible */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          <button
            onClick={() => toggleSection('summary')}
            className="w-full bg-gray-50 px-6 py-4 border-b border-gray-200 flex items-center justify-between hover:bg-gray-100 transition-colors duration-200"
          >
            <div className="flex items-center gap-3">
              <FileText className="w-5 h-5 text-indigo-600" />
              <h3 className="text-lg font-semibold text-gray-900">Detailed Analysis</h3>
            </div>
            {expandedSections.summary ? (
              <ChevronUp className="w-5 h-5 text-gray-600" />
            ) : (
              <ChevronDown className="w-5 h-5 text-gray-600" />
            )}
          </button>
          
          {expandedSections.summary && (
            <div className="p-6">
              <div className="prose prose-gray max-w-none">
                <p className="text-gray-700 leading-relaxed">
                  {content.fullSummary}
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default DocumentViewer;