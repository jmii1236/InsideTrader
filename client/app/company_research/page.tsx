"use client"
import { useState, useEffect } from 'react';
import { Newspaper, BarChart2, Zap, Search } from 'lucide-react';
import { motion } from 'framer-motion';

interface CompanyData {
  name: string;
  description: string;
  logo: React.ReactNode;
  founded: string;
  employees: string;
  headquarters: string;
  ceo: string;
}

interface QuarterlyData {
  quarter: string;
  revenue: number;
  eps: number;
}

export default function CompanyResearch() {
  const [isLoaded, setIsLoaded] = useState(false);
  const [selectedCompany, setSelectedCompany] = useState<CompanyData | null>(null);
  const [isChartAnimating, setIsChartAnimating] = useState(false);
  
  // Search functionality from first page
  const [searchTerm, setSearchTerm] = useState("");
  const [investorPageUrl, setInvestorPageUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Dummy company
  const nexTechInnovations: CompanyData = {
    name: "NexTech Innovations Inc.",
    description: "NexTech Innovations is a pioneering technology company at the intersection of artificial intelligence and renewable energy. Our flagship products include AI-powered energy management systems, sustainable computing platforms, and neural interface technologies. With operations in North America, Europe, and Asia, we're committed to creating technology that advances humanity while preserving our planet.",
    logo: (
      <div className="text-orange-500">
        <Zap size={40} />
      </div>
    ),
    founded: "2018",
    employees: "24,500",
    headquarters: "Austin, TX",
    ceo: "Dr. Alexandra Chen"
  };

  // Quarterly data for chart
  const quarterlyData: QuarterlyData[] = [
    { quarter: "Q1-23", revenue: 18.5, eps: 0.92 },
    { quarter: "Q2-23", revenue: 20.1, eps: 1.05 },
    { quarter: "Q3-23", revenue: 19.2, eps: 0.98 },
    { quarter: "Q4-23", revenue: 21.8, eps: 1.12 },
    { quarter: "Q1-24", revenue: 22.5, eps: 1.17 },
    { quarter: "Q2-24", revenue: 24.3, eps: 1.26 },
    { quarter: "Q3-24", revenue: 25.8, eps: 1.32 },
    { quarter: "Q4-24", revenue: 28.4, eps: 1.41 },
    { quarter: "Q1-25", revenue: 29.7, eps: 1.47 },
    { quarter: "Q2-25", revenue: 31.2, eps: 1.52 },
  ];

  // Search functionality (not sure if this will work)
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

  useEffect(() => {
    // start data loading
    setTimeout(() => {
      setIsLoaded(true);
      setSelectedCompany(nexTechInnovations);
      
      // chart animation
      setTimeout(() => {
        setIsChartAnimating(true);
      }, 500);
    }, 500);
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { 
        duration: 0.6,
        when: "beforeChildren",
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { 
      y: 0, 
      opacity: 1,
      transition: { duration: 0.5 }
    }
  };

  return (
    <div className="min-h-screen bg-black text-white p-6">
      {/* Header with company logo, name and search bar */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center">
            <h1 className="text-2xl font-bold">Company Research</h1>
          </div>
          
          {/* Search functionality from first page */}
          <div className="flex-grow max-w-md ml-6">
            <div className="relative">
              <input
                type="text"
                placeholder="Enter Company Symbol (e.g. AAPL)"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value.toUpperCase())}
                className="w-full p-2 pl-10 rounded border border-gray-700 bg-black text-white focus:outline-none focus:border-orange-500"
              />
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            </div>
          </div>
        </div>
        
        {/* Loading and error states for search */}
        <div className="mb-2 flex justify-end">
          {loading && <p className="text-orange-500 text-sm">Loading investor info...</p>}
          {error && <p className="text-red-500 text-sm">Error: {error}</p>}
          {investorPageUrl && (
            <div className="text-right">
              <a
                href={investorPageUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-orange-400 hover:text-orange-300 underline text-sm"
              >
                Visit {searchTerm} Investor Relations Page
              </a>
            </div>
          )}
        </div>
      </div>

      {/* Main Content in Two Columns Layout */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        {/* Company Overview Card */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isLoaded ? "visible" : "hidden"}
        >
          <motion.div 
            variants={itemVariants}
            className="rounded-xl overflow-hidden border-2 border-gray-700 h-full"
          >
            <div className="bg-black p-4 border-b-2 border-gray-700">
              <div className="flex items-center">
                <Newspaper className="h-5 w-5 mr-2 text-orange-500" />
                <h2 className="text-lg font-semibold">Company Overview</h2>
              </div>
            </div>
            <div className="p-6 bg-black bg-opacity-5 h-full">
              {/* New company name header with logo */}
              <div className="flex items-center mb-6 justify-center bg-black p-4 rounded-lg border border-gray-700">
                <div className="text-orange-500 mr-3">
                  <Zap size={32} />
                </div>
                <h2 className="text-2xl font-bold text-white">NexTech</h2>
              </div>
              
              {/* About the company */}
              <div className="bg-black rounded-lg p-4 border border-gray-800 hover:bg-gray-800 transition-all duration-300 ease-in-out">
                <h3 className="font-medium mb-2 text-orange-500">About NexTech Innovations Inc.</h3>
                <p className="text-gray-300 text-sm leading-relaxed">
                  {selectedCompany?.description}
                </p>
                
                {/* Company facts */}
                <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
                  <div>
                    <span className="text-gray-400">Founded:</span>
                    <span className="ml-2 text-white">{selectedCompany?.founded}</span>
                  </div>
                  <div>
                    <span className="text-gray-400">Employees:</span>
                    <span className="ml-2 text-white">{selectedCompany?.employees}</span>
                  </div>
                  <div>
                    <span className="text-gray-400">Headquarters:</span>
                    <span className="ml-2 text-white">{selectedCompany?.headquarters}</span>
                  </div>
                  <div>
                    <span className="text-gray-400">CEO:</span>
                    <span className="ml-2 text-white">{selectedCompany?.ceo}</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* Quarterly Data Card */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isLoaded ? "visible" : "hidden"}
        >
          <motion.div 
            variants={itemVariants}
            className="rounded-xl overflow-hidden border-2 border-gray-700 h-full"
          >
            <div className="bg-black p-4 border-b-2 border-gray-700">
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <BarChart2 className="h-5 w-5 mr-2 text-orange-500" />
                  <h2 className="text-lg font-semibold">Quarterly Performance</h2>
                </div>
                <div className="text-xs text-gray-400">
                  Revenue and EPS
                </div>
              </div>
            </div>
            <div className="p-6 bg-black bg-opacity-50 h-full">
              {/* Chart */}
              <div className="h-72 relative">
                {/* Y-axis labels */}
                <div className="absolute left-0 top-0 h-full flex flex-col justify-between text-xs text-gray-500 pb-8">
                  <div>35B</div>
                  <div>28B</div>
                  <div>21B</div>
                  <div>14B</div>
                  <div>7B</div>
                  <div>0</div>
                </div>
                
                {/* Bar chart */}
                <div className="flex h-full items-end space-x-2 pb-8">
                  {quarterlyData.map((quarter, index) => (
                    <div 
                      key={index} 
                      className="flex-1 flex flex-col items-center relative group"
                    >
                      {/* Revenue bar with animation */}
                      <motion.div 
                        className="w-full bg-gradient-to-t from-orange-800 to-orange-500 rounded-t-sm relative z-10"
                        initial={{ height: 0 }}
                        animate={{ height: isChartAnimating ? `${(quarter.revenue / 35) * 100}%` : 0 }}
                        transition={{ duration: 0.7, delay: index * 0.1 }}
                      />
                      
                      {/* EPS indicator dot */}
                      <motion.div 
                        className="absolute w-2 h-2 bg-orange-400 rounded-full z-20"
                        style={{ 
                          bottom: `${(quarter.eps / 1.6) * 100}%` 
                        }}
                        initial={{ scale: 0, opacity: 0 }}
                        animate={{ 
                          scale: isChartAnimating ? 1 : 0,
                          opacity: isChartAnimating ? 1 : 0
                        }}
                        transition={{ duration: 0.3, delay: 0.7 + (index * 0.1) }}
                      />
                      
                      {/* Quarter label */}
                      <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 -translate-y-2 text-xs text-gray-400">
                        {quarter.quarter}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Legend */}
              <div className="flex items-center justify-center text-sm mt-2">
                <div className="flex items-center mr-4">
                  <div className="w-3 h-3 bg-gradient-to-t from-orange-800 to-orange-500 rounded mr-1"></div>
                  <span className="text-gray-300 text-xs">Revenue</span>
                </div>
                <div className="flex items-center">
                  <div className="w-3 h-3 bg-orange-400 rounded mr-1"></div>
                  <span className="text-gray-300 text-xs">EPS</span>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Business Summary Section */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate={isLoaded ? "visible" : "hidden"}
        className="mb-6"
      >
        <motion.div 
          variants={itemVariants}
          className="rounded-xl overflow-hidden border-2 border-gray-700"
        >
          <div className="bg-black p-4 border-b-2 border-gray-700">
            <h2 className="text-lg font-semibold">Business Summary</h2>
          </div>
          <div className="p-6 bg-black bg-opacity-50">
            <p className="text-gray-300">
              <span className="text-orange-500">NexTech Innovations</span> is a global technology leader specializing in the convergence of artificial intelligence and renewable energy solutions. The company's core business is divided into three primary segments: Intelligent Energy Systems, AI Computing Platforms, and Neural Interfaces.
            </p>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}
