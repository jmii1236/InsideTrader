"use client"
import { useState, useEffect } from 'react';
import { BarChart2, TrendingUp, MessageCircle, FileText, Users, Zap } from 'lucide-react';
import { motion } from 'framer-motion';

interface SentimentData {
  source: string;
  positive: number;
  neutral: number;
  negative: number;
  icon: React.ReactNode;
}

interface SentimentTrend {
  date: string;
  sentiment: number; // -100 to 100 scale (what AI reccoemmended)
}

interface NewsMention {
  title: string;
  source: string;
  date: string;
  sentiment: 'positive' | 'neutral' | 'negative';
  summary: string;
}

export default function SentimentAnalysis() {
  const [isLoaded, setIsLoaded] = useState(false);
  const [selectedCompany, setSelectedCompany] = useState("NexTech Innovations Inc.");
  const [isTrendAnimating, setIsTrendAnimating] = useState(false);

  // Sentiment data from different sources
  const sentimentData: SentimentData[] = [
    {
      source: "Social Media",
      positive: 62,
      neutral: 28,
      negative: 10,
      icon: <MessageCircle className="h-5 w-5 text-orange-500" />
    },
    {
      source: "News Articles",
      positive: 45,
      neutral: 42,
      negative: 13,
      icon: <FileText className="h-5 w-5 text-orange-500" />
    },
    {
      source: "Analyst Reports",
      positive: 55,
      neutral: 35,
      negative: 10,
      icon: <Users className="h-5 w-5 text-orange-500" />
    }
  ];

  // Sentiment trend over time of one month 
  const sentimentTrend: SentimentTrend[] = [
    { date: "Apr 1", sentiment: 25 },
    { date: "Apr 5", sentiment: 35 },
    { date: "Apr 9", sentiment: 30 },
    { date: "Apr 13", sentiment: 45 },
    { date: "Apr 17", sentiment: 20 },
    { date: "Apr 21", sentiment: 40 },
    { date: "Apr 25", sentiment: 60 },
    { date: "Apr 29", sentiment: 55 },
    { date: "May 3", sentiment: 65 },
    { date: "May 7", sentiment: 70 },
  ];

  // Recent news mentions related to the company
  const newsMentions: NewsMention[] = [
    {
      title: "NexTech's New AI Platform Exceeds Industry Expectations",
      source: "Tech Daily",
      date: "May 6, 2025",
      sentiment: "positive",
      summary: "NexTech's latest AI platform has shown remarkable performance in early tests, surpassing industry benchmarks by 40%."
    },
    {
      title: "Analysts Weigh In On NexTech's Q2 Outlook",
      source: "Market Watch",
      date: "May 3, 2025",
      sentiment: "neutral",
      summary: "While Q1 results were strong, analysts remain cautious about NexTech's growth projections for Q2 due to supply chain concerns."
    },
    {
      title: "NexTech Partners With Leading Energy Provider",
      source: "Energy Journal",
      date: "April 28, 2025",
      sentiment: "positive",
      summary: "The new partnership aims to deploy NexTech's energy management systems across 12 major metropolitan areas."
    }
  ];

  useEffect(() => {
    // start data loading
    setTimeout(() => {
      setIsLoaded(true);
      
      // load trend animation after data is loaded
      setTimeout(() => {
        setIsTrendAnimating(true);
      }, 500);
    }, 300);
  }, []);

  // Calculate sentiment score
  const calculateOverallSentiment = () => {
    let totalPositive = 0;
    let totalNeutral = 0;
    let totalNegative = 0;
    let count = 0;
    
    sentimentData.forEach(data => {
      totalPositive += data.positive;
      totalNeutral += data.neutral;
      totalNegative += data.negative;
      count++;
    });
    
    const avgPositive = totalPositive / count;
    const avgNegative = totalNegative / count;
    
    return Math.round(avgPositive - avgNegative);
  };

  const overallSentiment = calculateOverallSentiment();
  
  // Determine sentiment category + color
  const getSentimentCategory = (score: number) => {
    if (score >= 40) return { label: "Bullish", color: "text-green-500" };
    if (score >= 10) return { label: "Slightly Bullish", color: "text-green-400" };
    if (score > -10) return { label: "Neutral", color: "text-gray-400" };
    if (score > -40) return { label: "Slightly Bearish", color: "text-red-400" };
    return { label: "Bearish", color: "text-red-500" };
  };
  
  const sentimentCategory = getSentimentCategory(overallSentiment);

  // Animation variants for the container and items
  // These are used to animate the entrance of the cards and their contents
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
      {/* Header with company name */}
      <motion.div 
        className="mb-8 flex items-center"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: isLoaded ? 1 : 0, y: isLoaded ? 0 : -20 }}
        transition={{ duration: 0.5 }}
      >
        <div className="text-orange-500 mr-3">
          <Zap size={28} />
        </div>
        <h1 className="text-2xl font-bold">{selectedCompany} - Sentiment Analysis</h1>
      </motion.div>

      {/* Overall Sentiment Score */}
      <motion.div 
        className="mb-6"
        variants={containerVariants}
        initial="hidden"
        animate={isLoaded ? "visible" : "hidden"}
      >
        <motion.div 
          className="rounded-xl overflow-hidden border-2 border-gray-700"
          variants={itemVariants}
        >
          <div className="bg-black p-4 border-b-2 border-gray-700">
            <div className="flex items-center">
              <TrendingUp className="h-5 w-5 mr-2 text-orange-500" />
              <h2 className="text-lg font-semibold">Overall Market Sentiment</h2>
            </div>
          </div>
          <div className="p-6 bg-black bg-opacity-5 flex items-center justify-between">
            <div>
              <p className="text-gray-400 text-sm">Current Sentiment</p>
              <motion.h3 
                className={`text-3xl font-bold ${sentimentCategory.color}`}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: isLoaded ? 1 : 0, scale: isLoaded ? 1 : 0.9 }}
                transition={{ duration: 0.5, delay: 0.3 }}
              >
                {sentimentCategory.label}
              </motion.h3>
              <p className="text-gray-300 text-sm mt-1">
                Based on analysis of social media, news, and analyst reports
              </p>
            </div>
            
            {/* Sentiment Score */}
            <div className="text-center">
              <motion.div 
                className="w-24 h-24 rounded-full bg-gray-800 flex items-center justify-center mx-auto"
                initial={{ scale: 0 }}
                animate={{ scale: isLoaded ? 1 : 0 }}
                transition={{ type: "spring", stiffness: 260, damping: 20, delay: 0.5 }}
              >
                <div className={`text-3xl font-bold ${sentimentCategory.color}`}>
                  {overallSentiment > 0 ? '+' : ''}{overallSentiment}
                </div>
              </motion.div>
              <p className="text-gray-400 text-xs mt-2">Score range: -100 to +100</p>
            </div>
          </div>
        </motion.div>
      </motion.div>

      {/* Main Content in Two Columns Layout */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        {/* Source Breakdown Card */}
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
                <BarChart2 className="h-5 w-5 mr-2 text-orange-500" />
                <h2 className="text-lg font-semibold">Sentiment by Source</h2>
              </div>
            </div>
            <div className="p-6 bg-black bg-opacity-5 h-full">
              {sentimentData.map((data, index) => (
                <motion.div 
                  key={index} 
                  className="mb-5 last:mb-0"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: isLoaded ? 1 : 0, x: isLoaded ? 0 : -20 }}
                  transition={{ duration: 0.5, delay: 0.3 + (index * 0.15) }}
                >
                  <div className="flex items-center mb-2">
                    {data.icon}
                    <h3 className="text-md font-medium ml-2">{data.source}</h3>
                  </div>
                  
                  {/* Bar chart for this source */}
                  <div className="h-8 w-full bg-gray-800 rounded-md overflow-hidden relative">
                    <motion.div 
                      className="h-full bg-green-500 absolute left-0"
                      initial={{ width: 0 }}
                      animate={{ width: isLoaded ? `${data.positive}%` : 0 }}
                      transition={{ duration: 0.8, delay: 0.5 + (index * 0.15) }}
                    />
                    <motion.div 
                      className="h-full bg-gray-700 absolute left-0"
                      initial={{ width: 0 }}
                      animate={{ width: isLoaded ? `${data.positive + data.neutral}%` : 0 }}
                      transition={{ duration: 0.8, delay: 0.5 + (index * 0.15) }}
                    />
                    
                    {/* Labels */}
                    <div className="absolute inset-0 flex items-center px-3 text-xs">
                      <span className="text-white font-medium">{`${data.positive}% Positive`}</span>
                      <span className="text-white mx-2">/</span>
                      <span className="text-gray-300">{`${data.neutral}% Neutral`}</span>
                      <span className="text-white mx-2">/</span>
                      <span className="text-red-300">{`${data.negative}% Negative`}</span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.div>

        {/* Sentiment Trend Card */}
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
                  <TrendingUp className="h-5 w-5 mr-2 text-orange-500" />
                  <h2 className="text-lg font-semibold">Sentiment Trend</h2>
                </div>
              </div>
            </div>
            <div className="p-6 bg-black bg-opacity-50 h-full">
              {/* Line Chart */}
              <div className="h-64 relative">
                {/* Chart area */}
                <div className="absolute left-0 top-0 w-full h-full">
                  {/* Zero line (neutral) */}
                  <div className="absolute left-0 w-full h-px bg-gray-600" style={{ top: '50%' }}></div>
                  
                  {/* Line graph */}
                  <svg className="absolute inset-0 w-full h-full overflow-visible" viewBox="0 0 100 100" preserveAspectRatio="none">
                    {/* Animated Line path */}
                    <motion.path
                      d={sentimentTrend.map((point, i) => {
                        const x = (i / (sentimentTrend.length - 1)) * 100;
                        // Convert -100 to 100 scale to 0-100 for SVG (where 50 is neutral)
                        const y = 50 - (point.sentiment / 2);
                        return `${i === 0 ? 'M' : 'L'} ${x} ${y}`;
                      }).join(' ')}
                      fill="none"
                      stroke="#f97316"
                      strokeWidth="2"
                      strokeLinecap="round"
                      initial={{ pathLength: 0, opacity: 0 }}
                      animate={{ 
                        pathLength: isTrendAnimating ? 1 : 0, 
                        opacity: isTrendAnimating ? 1 : 0
                      }}
                      transition={{ duration: 1.5, ease: "easeInOut" }}
                    />
                    
                    {/* Data points */}
                    {sentimentTrend.map((point, i) => {
                      const x = (i / (sentimentTrend.length - 1)) * 100;
                      const y = 50 - (point.sentiment / 2);
                      return (
                        <motion.circle
                          key={i}
                          cx={x}
                          cy={y}
                          r="2"
                          fill="#f97316"
                          initial={{ scale: 0, opacity: 0 }}
                          animate={{ 
                            scale: isTrendAnimating ? 1 : 0, 
                            opacity: isTrendAnimating ? 1 : 0 
                          }}
                          transition={{ duration: 0.3, delay: 1.2 + (i * 0.08) }}
                        />
                      );
                    })}
                  </svg>
                </div>
                
                {/* Y-axis labels */}
                <div className="absolute left-0 top-0 h-full flex flex-col justify-between text-xs text-gray-500 pb-6 pt-2">
                  <div>Bullish</div>
                  <div className="text-gray-600">Neutral</div>
                  <div>Bearish</div>
                </div>
                
                {/* X-axis labels */}
                <div className="absolute bottom-0 left-8 right-0 flex justify-between text-xs text-gray-500">
                  {sentimentTrend.filter((_, index) => index % 3 === 0).map((point, index) => (
                    <div key={index}>{point.date}</div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Recent News Mentions */}
      <motion.div 
        className="mb-6"
        variants={containerVariants}
        initial="hidden"
        animate={isLoaded ? "visible" : "hidden"}
      >
        <motion.div 
          variants={itemVariants}
          className="rounded-xl overflow-hidden border-2 border-gray-700"
        >
          <div className="bg-black p-4 border-b-2 border-gray-700">
            <div className="flex items-center">
              <FileText className="h-5 w-5 mr-2 text-orange-500" />
              <h2 className="text-lg font-semibold">Recent News Mentions</h2>
            </div>
          </div>
          <div className="p-4 bg-black bg-opacity-50">
            <div className="space-y-4">
              {newsMentions.map((news, index) => (
                <motion.div 
                  key={index}
                  className="border border-gray-800 rounded-lg p-4 hover:bg-gray-900 transition-colors"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: isLoaded ? 1 : 0, y: isLoaded ? 0 : 20 }}
                  transition={{ duration: 0.5, delay: 0.8 + (index * 0.2) }}
                >
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-medium text-white">{news.title}</h3>
                    <div 
                      className={`px-2 py-1 rounded text-xs font-medium ${
                        news.sentiment === 'positive' ? 'bg-green-900 text-green-300' :
                        news.sentiment === 'negative' ? 'bg-red-900 text-red-300' :
                        'bg-gray-800 text-gray-300'
                      }`}
                    >
                      {news.sentiment.charAt(0).toUpperCase() + news.sentiment.slice(1)}
                    </div>
                  </div>
                  <p className="text-gray-300 text-sm mb-2">{news.summary}</p>
                  <div className="flex justify-between items-center text-xs text-gray-400">
                    <span>{news.source}</span>
                    <span>{news.date}</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}
