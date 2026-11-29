"use client";

import { useState } from "react";
import Link from "next/link";
import { formatDateTime, formatPKR } from "../lib/utils";
import type { Enquiry, EnquiryStatus, QuoteFormData, ContactFormData } from "../lib/types";
import { updateStatus, removeEnquiry, signOut, seedData } from "../actions/admin";

function StatusBadge({ status }: { status: EnquiryStatus }) {
  const colors = {
    new: "bg-red-100 text-red-800 border-red-200",
    contacted: "bg-blue-100 text-blue-800 border-blue-200",
    quoted: "bg-yellow-100 text-yellow-800 border-yellow-200",
    closed: "bg-green-100 text-green-800 border-green-200",
  };
  
  return (
    <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider border ${colors[status]}`}>
      {status}
    </span>
  );
}

export default function DashboardClient({ initialEnquiries }: { initialEnquiries: Enquiry[] }) {
  const [enquiries, setEnquiries] = useState<Enquiry[]>(initialEnquiries);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [filterStatus, setFilterStatus] = useState<EnquiryStatus | "all">("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);

  // Derived state
  const selectedEnquiry = enquiries.find(e => e.id === selectedId) || null;
  
  const filteredEnquiries = enquiries.filter(e => {
    // Status filter
    if (filterStatus !== "all" && e.status !== filterStatus) return false;
    
    // Search filter
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      const isMatch = 
        e.reference.toLowerCase().includes(q) ||
        e.data.fullName.toLowerCase().includes(q) ||
        e.data.email.toLowerCase().includes(q) ||
        (e.data.phone && e.data.phone.toLowerCase().includes(q));
      if (!isMatch) return false;
    }
    
    return true;
  });

  // Handlers
  const handleStatusChange = async (id: string, newStatus: EnquiryStatus) => {
    setIsProcessing(true);
    const res = await updateStatus(id, newStatus);
    if (res.success) {
      setEnquiries(prev => 
        prev.map(e => e.id === id ? { ...e, status: newStatus, updatedAt: new Date().toISOString() } : e)
      );
    }
    setIsProcessing(false);
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm("Are you sure you want to delete this enquiry? This cannot be undone.")) return;
    
    setIsProcessing(true);
    const res = await removeEnquiry(id);
    if (res.success) {
      setEnquiries(prev => prev.filter(e => e.id !== id));
      if (selectedId === id) setSelectedId(null);
    }
    setIsProcessing(false);
  };

  const handleSeed = async () => {
    setIsProcessing(true);
    await seedData();
    // Reload page to get new data
    window.location.reload();
  };

  // Helper to render specific enquiry details
  const renderEnquiryDetails = (enq: Enquiry) => {
    if (enq.source === "quote-form") {
      const d = enq.data as QuoteFormData;
      return (
        <div className="space-y-6">
          <div className="grid grid-cols-2 gap-4 bg-warm-50 p-4 rounded-lg">
            <div>
              <p className="text-xs text-ink-500 uppercase tracking-wider mb-1">Service</p>
              <p className="font-medium text-ink-900 capitalize">{d.service.replace(/-/g, " ")}</p>
            </div>
            <div>
              <p className="text-xs text-ink-500 uppercase tracking-wider mb-1">Frequency</p>
              <p className="font-medium text-ink-900 capitalize">{d.frequency}</p>
            </div>
            <div>
              <p className="text-xs text-ink-500 uppercase tracking-wider mb-1">Property</p>
              <p className="font-medium text-ink-900 capitalize">{d.propertyType}, {d.floorArea} sq ft</p>
            </div>
            <div>
              <p className="text-xs text-ink-500 uppercase tracking-wider mb-1">Rooms</p>
              <p className="font-medium text-ink-900">{d.propertyType === 'office' ? 'N/A' : `${d.bedrooms} Bed, ${d.bathrooms} Bath`}</p>
            </div>
          </div>

          <div>
            <h4 className="font-bold text-sm mb-2 text-ink-900 border-b pb-1">Location & Schedule</h4>
            <div className="grid grid-cols-2 gap-4 mt-3">
              <div>
                <p className="text-xs text-ink-500 mb-1">Area</p>
                <p className="text-sm font-medium">{d.serviceArea}</p>
              </div>
              <div>
                <p className="text-xs text-ink-500 mb-1">Date & Time</p>
                <p className="text-sm font-medium">{d.preferredDate} ({d.preferredTime})</p>
              </div>
            </div>
          </div>

          <div>
            <h4 className="font-bold text-sm mb-2 text-ink-900 border-b pb-1">Requested Extras</h4>
            <ul className="text-sm space-y-1 mt-3">
              {Object.entries(d.extras).filter(([_, v]) => v).map(([k]) => (
                <li key={k} className="flex items-center text-ink-700">
                  <span className="text-teal-500 mr-2">✓</span>
                  {k.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}
                </li>
              ))}
              {Object.values(d.extras).every(v => !v) && (
                <li className="text-ink-500 italic">None selected</li>
              )}
            </ul>
          </div>

          {d.notes && (
            <div>
              <h4 className="font-bold text-sm mb-2 text-ink-900 border-b pb-1">Additional Notes</h4>
              <p className="text-sm text-ink-700 bg-white border border-warm-200 p-3 rounded mt-3 whitespace-pre-wrap">
                {d.notes}
              </p>
            </div>
          )}
        </div>
      );
    } else {
      const d = enq.data as ContactFormData;
      return (
        <div className="space-y-6">
          <div>
            <h4 className="font-bold text-sm mb-2 text-ink-900 border-b pb-1">Subject</h4>
            <p className="text-sm font-medium mt-3">{d.subject}</p>
          </div>
          <div>
            <h4 className="font-bold text-sm mb-2 text-ink-900 border-b pb-1">Message</h4>
            <p className="text-sm text-ink-700 bg-white border border-warm-200 p-3 rounded mt-3 whitespace-pre-wrap">
              {d.message}
            </p>
          </div>
        </div>
      );
    }
  };

  return (
    <div className="flex h-screen overflow-hidden">
      
      {/* ─── Sidebar List ────────────────────────────────────────────── */}
      <div className="w-full md:w-1/3 lg:w-1/4 bg-white border-r border-warm-200 flex flex-col h-full z-10">
        
        {/* Header */}
        <div className="p-4 border-b border-warm-200 bg-teal-900 text-white flex justify-between items-center shrink-0">
          <Link href="/" className="font-bold text-lg hover:text-teal-200 transition-colors">NeatNest Admin</Link>
          <button onClick={() => signOut()} className="text-xs text-teal-200 hover:text-white transition-colors">
            Sign out
          </button>
        </div>

        {/* Filters */}
        <div className="p-4 border-b border-warm-200 shrink-0 bg-warm-50 space-y-3">
          <input
            type="text"
            placeholder="Search by name, ref, email..."
            className="form-input text-sm py-1.5"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <div className="flex gap-2">
            <select 
              className="form-input text-sm py-1.5 flex-1"
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value as EnquiryStatus | "all")}
            >
              <option value="all">All Statuses</option>
              <option value="new">New</option>
              <option value="contacted">Contacted</option>
              <option value="quoted">Quoted</option>
              <option value="closed">Closed</option>
            </select>
          </div>
        </div>

        {/* List */}
        <div className="overflow-y-auto flex-1">
          {filteredEnquiries.length === 0 ? (
            <div className="p-8 text-center text-ink-500 text-sm">
              <p>No enquiries found.</p>
              {enquiries.length === 0 && (
                <button onClick={handleSeed} disabled={isProcessing} className="mt-4 btn btn-outline btn-sm">
                  Seed Demo Data
                </button>
              )}
            </div>
          ) : (
            <ul className="divide-y divide-warm-100">
              {filteredEnquiries.map(enq => (
                <li key={enq.id}>
                  <button
                    onClick={() => setSelectedId(enq.id)}
                    className={`w-full text-left p-4 hover:bg-warm-50 transition-colors block focus:outline-none focus:bg-teal-50 ${
                      selectedId === enq.id ? "bg-teal-50 border-l-4 border-teal-500" : "border-l-4 border-transparent"
                    }`}
                  >
                    <div className="flex justify-between items-start mb-1">
                      <span className="font-mono text-xs font-bold text-teal-700">{enq.reference}</span>
                      <StatusBadge status={enq.status} />
                    </div>
                    <p className="font-semibold text-ink-900 text-sm truncate">{enq.data.fullName}</p>
                    <div className="flex justify-between items-end mt-2">
                      <span className="text-xs text-ink-500 capitalize bg-white px-2 py-0.5 rounded border border-warm-200">
                        {enq.source === 'quote-form' ? 'Quote' : 'Contact'}
                      </span>
                      <span className="text-[10px] text-ink-400">
                        {new Date(enq.createdAt).toLocaleDateString()}
                      </span>
                    </div>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      {/* ─── Detail View ─────────────────────────────────────────────── */}
      <div className={`w-full md:w-2/3 lg:w-3/4 bg-warm-50 flex flex-col h-full absolute md:static inset-0 z-20 md:z-auto transition-transform ${
        selectedId ? "translate-x-0" : "translate-x-full md:translate-x-0"
      }`}>
        
        {selectedEnquiry ? (
          <>
            {/* Detail Header */}
            <div className="bg-white border-b border-warm-200 p-4 md:p-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 shrink-0 shadow-sm">
              <div className="flex items-center gap-4">
                <button 
                  className="md:hidden p-2 -ml-2 text-ink-500 hover:text-ink-900"
                  onClick={() => setSelectedId(null)}
                >
                  ← Back
                </button>
                <div>
                  <div className="flex items-center gap-3 mb-1">
                    <h2 className="text-xl font-bold text-ink-900">{selectedEnquiry.reference}</h2>
                    <StatusBadge status={selectedEnquiry.status} />
                  </div>
                  <p className="text-xs text-ink-500">
                    Received: {formatDateTime(selectedEnquiry.createdAt)}
                  </p>
                </div>
              </div>

              {/* Actions */}
              <div className="flex flex-wrap gap-2 w-full sm:w-auto">
                <select
                  value={selectedEnquiry.status}
                  onChange={(e) => handleStatusChange(selectedEnquiry.id, e.target.value as EnquiryStatus)}
                  disabled={isProcessing}
                  className="form-input py-1.5 text-sm w-auto bg-white border-warm-300"
                >
                  <option value="new">Mark as New</option>
                  <option value="contacted">Mark as Contacted</option>
                  <option value="quoted">Mark as Quoted</option>
                  <option value="closed">Mark as Closed</option>
                </select>
                
                <button 
                  onClick={() => handleDelete(selectedEnquiry.id)}
                  disabled={isProcessing}
                  className="btn btn-sm bg-white text-red-600 border border-red-200 hover:bg-red-50 transition-colors"
                >
                  Delete
                </button>
              </div>
            </div>

            {/* Detail Body */}
            <div className="flex-1 overflow-y-auto p-4 md:p-8">
              <div className="max-w-3xl mx-auto space-y-6">
                
                {/* Contact Card */}
                <div className="bg-white rounded-xl shadow-sm border border-warm-200 p-6">
                  <h3 className="font-bold text-lg mb-4 flex items-center gap-2 border-b pb-2">
                    <svg className="w-5 h-5 text-teal-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                    </svg>
                    Contact Information
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <p className="text-xs text-ink-500 mb-1">Full Name</p>
                      <p className="font-medium text-ink-900">{selectedEnquiry.data.fullName}</p>
                    </div>
                    <div>
                      <p className="text-xs text-ink-500 mb-1">Email</p>
                      <a href={`mailto:${selectedEnquiry.data.email}`} className="font-medium text-teal-700 hover:underline break-all">
                        {selectedEnquiry.data.email}
                      </a>
                    </div>
                    <div>
                      <p className="text-xs text-ink-500 mb-1">Phone</p>
                      {selectedEnquiry.data.phone ? (
                        <a href={`tel:${selectedEnquiry.data.phone.replace(/\s/g, '')}`} className="font-medium text-teal-700 hover:underline">
                          {selectedEnquiry.data.phone}
                        </a>
                      ) : (
                        <p className="text-ink-400 italic">Not provided</p>
                      )}
                    </div>
                    {selectedEnquiry.source === 'quote-form' && (
                      <div>
                        <p className="text-xs text-ink-500 mb-1">Prefers</p>
                        <p className="font-medium text-ink-900 capitalize">{(selectedEnquiry.data as QuoteFormData).contactMethod}</p>
                      </div>
                    )}
                  </div>
                </div>

                {/* Specific Details Card */}
                <div className="bg-white rounded-xl shadow-sm border border-warm-200 p-6">
                  <h3 className="font-bold text-lg mb-4 flex items-center gap-2 border-b pb-2">
                    <svg className="w-5 h-5 text-teal-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                    </svg>
                    {selectedEnquiry.source === 'quote-form' ? 'Quotation Requirements' : 'Message Contents'}
                  </h3>
                  {renderEnquiryDetails(selectedEnquiry)}
                </div>
                
                {selectedEnquiry.ip && (
                  <div className="text-xs text-ink-400 text-center">
                    Submission IP: {selectedEnquiry.ip}
                  </div>
                )}
              </div>
            </div>
          </>
        ) : (
          <div className="flex-1 flex items-center justify-center text-ink-400 p-8 text-center hidden md:flex">
            <div>
              <svg className="w-16 h-16 mx-auto mb-4 text-warm-200" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
              </svg>
              <p>Select an enquiry from the list to view details.</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
