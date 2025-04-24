"use client";
import React, { useState, useEffect } from "react";

export default function CompanyResearchPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [investorPageUrl, setInvestorPageUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!searchTerm) {
      setInvestorPageUrl(null);
      return;
    }

    setLoading(true);
    setError(null);

    fetch(`http://localhost:8000/company_research?company_symbol=${encodeURIComponent(searchTerm.trim())}`)
      .then(async (response) => {
        if (!response.ok) {
          throw new Error(`Failed to fetch, status: ${response.status}`);
        }
        const data = await response.json();
        setInvestorPageUrl(data.investor_page_url);
      })
      .catch((err) => {
        setError(err.message || "Error fetching investor page URL");
        setInvestorPageUrl(null);
      })
      .finally(() => {
        setLoading(false);
      });
  }, [searchTerm]);

  return (
    <div className="p-4 max-w-3xl mx-auto bg-black text-white min-h-screen">
      <h1 className="text-3xl font-bold text-yellow-400 mb-6">Company Research</h1>

      <div className="mb-4 flex items-center space-x-3">
        <input
          type="text"
          placeholder="Enter Company Symbol (e.g. AAPL)"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value.toUpperCase())}
          className="flex-grow p-2 rounded border border-gray-700 bg-black text-white focus:outline-none focus:border-yellow-400"
        />
      </div>

      {loading && <p>Loading investor info...</p>}

      {error && <p className="text-red-500">Error: {error}</p>}

      {investorPageUrl && (
        <div className="mt-6">
          <a
            href={investorPageUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-yellow-400 underline text-lg"
          >
            Visit {searchTerm} Investor Relations Page
          </a>
        </div>
      )}
    </div>
  );
}