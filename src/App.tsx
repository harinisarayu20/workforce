import React, { useState } from 'react';
import { BrainCog, Users, TrendingUp, CheckCircle, AlertTriangle } from 'lucide-react';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import { Pie } from 'react-chartjs-2';

ChartJS.register(ArcElement, Tooltip, Legend);

type AssessmentType = 'skills' | 'attrition' | 'experience' | null;

interface SkillsForm {
  jobRole: string;
  yearsExperience: string;
  primarySkills: string;
  secondarySkills: string;
  skillGaps: string;
}

interface AttritionForm {
  currentRole: string;
  satisfaction: string;
  workLife: string;
  growth: string;
  challenges: string;
}

interface ExperienceForm {
  industry: string;
  roleLevel: string;
  achievements: string;
  goals: string;
  strengths: string;
  weaknesses: string;
}

interface ChartData {
  labels: string[];
  datasets: {
    data: number[];
    backgroundColor: string[];
    borderColor: string[];
    borderWidth: number;
  }[];
}

function App() {
  const [activeAssessment, setActiveAssessment] = useState<AssessmentType>(null);
  const [showResults, setShowResults] = useState(false);
  const [showGetStarted, setShowGetStarted] = useState(true);
  
  const [skillsForm, setSkillsForm] = useState<SkillsForm>({
    jobRole: '',
    yearsExperience: '',
    primarySkills: '',
    secondarySkills: '',
    skillGaps: ''
  });

  const [attritionForm, setAttritionForm] = useState<AttritionForm>({
    currentRole: '',
    satisfaction: '',
    workLife: '',
    growth: '',
    challenges: ''
  });

  const [experienceForm, setExperienceForm] = useState<ExperienceForm>({
    industry: '',
    roleLevel: '',
    achievements: '',
    goals: '',
    strengths: '',
    weaknesses: ''
  });

  const handleGetStarted = () => {
    setShowGetStarted(false);
    window.scrollTo({
      top: document.querySelector('#services')?.offsetTop,
      behavior: 'smooth'
    });
  };

  const handleExploreMore = () => {
    window.open('https://www.linkedin.com/jobs/', '_blank');
  };

  const resetForms = () => {
    setSkillsForm({
      jobRole: '',
      yearsExperience: '',
      primarySkills: '',
      secondarySkills: '',
      skillGaps: ''
    });
    setAttritionForm({
      currentRole: '',
      satisfaction: '',
      workLife: '',
      growth: '',
      challenges: ''
    });
    setExperienceForm({
      industry: '',
      roleLevel: '',
      achievements: '',
      goals: '',
      strengths: '',
      weaknesses: ''
    });
  };

  const normalizeAndSplit = (input: string): string[] => {
    return input.toLowerCase().split(',').map(item => item.trim()).filter(Boolean);
  };

  const calculateSkillsScore = () => {
    const experienceScore = Math.min(parseInt(skillsForm.yearsExperience) * 10, 50);
    const primarySkills = normalizeAndSplit(skillsForm.primarySkills);
    const secondarySkills = normalizeAndSplit(skillsForm.secondarySkills);
    const skillGaps = normalizeAndSplit(skillsForm.skillGaps);
    
    const primarySkillsScore = primarySkills.length * 10;
    const secondarySkillsScore = secondarySkills.length * 5;
    const gapsPenalty = skillGaps.length * -5;
    
    return Math.max(Math.min(experienceScore + primarySkillsScore + secondarySkillsScore + gapsPenalty, 100), 0);
  };

  const generateSkillsChart = (): ChartData => {
    const primarySkills = normalizeAndSplit(skillsForm.primarySkills);
    const secondarySkills = normalizeAndSplit(skillsForm.secondarySkills);
    const skillGaps = normalizeAndSplit(skillsForm.skillGaps);

    return {
      labels: ['Primary Skills', 'Secondary Skills', 'Skill Gaps'],
      datasets: [{
        data: [primarySkills.length, secondarySkills.length, skillGaps.length],
        backgroundColor: ['#4CAF50', '#2196F3', '#F44336'],
        borderColor: ['#388E3C', '#1976D2', '#D32F2F'],
        borderWidth: 1
      }]
    };
  };

  const generateStrengthsChart = (): ChartData => {
    const strengths = normalizeAndSplit(experienceForm.strengths);
    const total = strengths.length;
    
    return {
      labels: strengths,
      datasets: [{
        data: strengths.map(() => (100 / total).toFixed(1)),
        backgroundColor: [
          '#4CAF50',
          '#2196F3',
          '#9C27B0',
          '#FF9800',
          '#795548',
          '#607D8B'
        ],
        borderColor: [
          '#388E3C',
          '#1976D2',
          '#7B1FA2',
          '#F57C00',
          '#5D4037',
          '#455A64'
        ],
        borderWidth: 1
      }]
    };
  };

  const handleSkillsSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setShowResults(true);
    window.scrollTo({
      top: document.querySelector('#results')?.offsetTop,
      behavior: 'smooth'
    });
  };

  const handleAttritionSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setShowResults(true);
    window.scrollTo({
      top: document.querySelector('#results')?.offsetTop,
      behavior: 'smooth'
    });
  };

  const handleExperienceSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setShowResults(true);
    window.scrollTo({
      top: document.querySelector('#results')?.offsetTop,
      behavior: 'smooth'
    });
  };

  const startNewAssessment = () => {
    setShowResults(false);
    setActiveAssessment(null);
    resetForms();
    window.scrollTo({
      top: document.querySelector('#services')?.offsetTop,
      behavior: 'smooth'
    });
  };

  const renderSkillsForm = () => (
    <form onSubmit={handleSkillsSubmit} className="space-y-6">
      <div>
        <label className="block text-sm font-medium text-gray-700">Job Role</label>
        <input
          type="text"
          className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
          value={skillsForm.jobRole}
          onChange={(e) => setSkillsForm({...skillsForm, jobRole: e.target.value})}
          required
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700">Years of Experience</label>
        <input
          type="number"
          min="0"
          max="50"
          className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
          value={skillsForm.yearsExperience}
          onChange={(e) => setSkillsForm({...skillsForm, yearsExperience: e.target.value})}
          required
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700">Primary Skills (comma-separated)</label>
        <textarea
          className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
          value={skillsForm.primarySkills}
          onChange={(e) => setSkillsForm({...skillsForm, primarySkills: e.target.value})}
          required
          placeholder="e.g., JavaScript, React, Node.js"
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700">Secondary Skills (comma-separated)</label>
        <textarea
          className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
          value={skillsForm.secondarySkills}
          onChange={(e) => setSkillsForm({...skillsForm, secondarySkills: e.target.value})}
          required
          placeholder="e.g., Git, Agile, Team Leadership"
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700">Skill Gaps (comma-separated)</label>
        <textarea
          className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
          value={skillsForm.skillGaps}
          onChange={(e) => setSkillsForm({...skillsForm, skillGaps: e.target.value})}
          placeholder="e.g., Cloud Architecture, Machine Learning"
        />
      </div>
      <button type="submit" className="w-full bg-brown-600 text-white py-2 px-4 rounded-md hover:bg-brown-700">
        Generate Skills Evaluation
      </button>
    </form>
  );

  const renderAttritionForm = () => (
    <form onSubmit={handleAttritionSubmit} className="space-y-6">
      <div>
        <label className="block text-sm font-medium text-gray-700">Current Role</label>
        <input
          type="text"
          className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
          value={attritionForm.currentRole}
          onChange={(e) => setAttritionForm({...attritionForm, currentRole: e.target.value})}
          required
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700">Job Satisfaction (1-10)</label>
        <input
          type="number"
          min="1"
          max="10"
          className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
          value={attritionForm.satisfaction}
          onChange={(e) => setAttritionForm({...attritionForm, satisfaction: e.target.value})}
          required
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700">Work-Life Balance (1-10)</label>
        <input
          type="number"
          min="1"
          max="10"
          className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
          value={attritionForm.workLife}
          onChange={(e) => setAttritionForm({...attritionForm, workLife: e.target.value})}
          required
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700">Growth Opportunities (1-10)</label>
        <input
          type="number"
          min="1"
          max="10"
          className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
          value={attritionForm.growth}
          onChange={(e) => setAttritionForm({...attritionForm, growth: e.target.value})}
          required
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700">Current Challenges</label>
        <textarea
          className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
          value={attritionForm.challenges}
          onChange={(e) => setAttritionForm({...attritionForm, challenges: e.target.value})}
          placeholder="Describe your current workplace challenges"
        />
      </div>
      <button type="submit" className="w-full bg-brown-600 text-white py-2 px-4 rounded-md hover:bg-brown-700">
        Generate Attrition Prediction
      </button>
    </form>
  );

  const renderExperienceForm = () => (
    <form onSubmit={handleExperienceSubmit} className="space-y-6">
      <div>
        <label className="block text-sm font-medium text-gray-700">Industry</label>
        <input
          type="text"
          className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
          value={experienceForm.industry}
          onChange={(e) => setExperienceForm({...experienceForm, industry: e.target.value})}
          required
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700">Role Level</label>
        <select
          className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
          value={experienceForm.roleLevel}
          onChange={(e) => setExperienceForm({...experienceForm, roleLevel: e.target.value})}
          required
        >
          <option value="">Select Level</option>
          <option value="entry">Entry Level</option>
          <option value="mid">Mid Level</option>
          <option value="senior">Senior Level</option>
          <option value="lead">Lead/Manager</option>
        </select>
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700">Key Strengths (comma-separated)</label>
        <textarea
          className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
          value={experienceForm.strengths}
          onChange={(e) => setExperienceForm({...experienceForm, strengths: e.target.value})}
          required
          placeholder="e.g., Leadership, Problem Solving, Communication"
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700">Areas for Improvement (comma-separated)</label>
        <textarea
          className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
          value={experienceForm.weaknesses}
          onChange={(e) => setExperienceForm({...experienceForm, weaknesses: e.target.value})}
          required
          placeholder="e.g., Public Speaking, Technical Writing"
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700">Key Achievements</label>
        <textarea
          className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
          value={experienceForm.achievements}
          onChange={(e) => setExperienceForm({...experienceForm, achievements: e.target.value})}
          required
          placeholder="List your major accomplishments and impacts"
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700">Career Goals</label>
        <textarea
          className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
          value={experienceForm.goals}
          onChange={(e) => setExperienceForm({...experienceForm, goals: e.target.value})}
          required
          placeholder="Describe your short and long-term career objectives"
        />
      </div>
      <button type="submit" className="w-full bg-brown-600 text-white py-2 px-4 rounded-md hover:bg-brown-700">
        Generate Experience Assessment
      </button>
    </form>
  );

  const renderResults = () => {
    if (!showResults) return null;

    let summary = '';
    let recommendations: string[] = [];
    let chartData: ChartData | null = null;

    if (activeAssessment === 'skills') {
      const score = calculateSkillsScore();
      const skillGaps = normalizeAndSplit(skillsForm.skillGaps);
      chartData = generateSkillsChart();
      
      summary = `Based on your ${skillsForm.yearsExperience} years of experience as a ${skillsForm.jobRole}, your skills competency score is ${score}/100.`;
      recommendations = [
        ...skillGaps.map(gap => `Consider focusing on ${gap} to address skill gaps`),
        'Pursue certifications in your primary skill areas',
        'Join professional communities to stay updated with industry trends'
      ];
    } else if (activeAssessment === 'attrition') {
      const riskScore = (
        (10 - parseInt(attritionForm.satisfaction)) +
        (10 - parseInt(attritionForm.workLife)) +
        (10 - parseInt(attritionForm.growth))
      ) / 3;
      
      summary = `Based on your responses, your attrition risk score is ${riskScore.toFixed(1)} out of 10`;
      recommendations = [
        'Schedule regular career development discussions',
        'Document and address specific work-life balance concerns',
        'Explore internal mobility and growth opportunities'
      ];
    } else if (activeAssessment === 'experience') {
      const strengths = normalizeAndSplit(experienceForm.strengths);
      const weaknesses = normalizeAndSplit(experienceForm.weaknesses);
      chartData = generateStrengthsChart();
      
      summary = `${experienceForm.roleLevel.charAt(0).toUpperCase() + experienceForm.roleLevel.slice(1)} level professional in ${experienceForm.industry}`;
      recommendations = [
        ...strengths.map(strength => `Leverage your strength in ${strength}`),
        ...weaknesses.map(weakness => `Focus on improving ${weakness}`),
        'Build a strong professional network',
        'Document achievements for performance reviews'
      ];
    }

    return (
      <div id="results" className="mt-8 p-6 bg-white rounded-lg shadow-md">
        <h3 className="text-2xl font-bold mb-4">Assessment Summary</h3>
        <p className="text-gray-700 mb-6">{summary}</p>
        
        {chartData && (
          <div className="mb-8 max-w-md mx-auto">
            <Pie data={chartData} options={{ responsive: true }} />
          </div>
        )}
        
        <h4 className="text-xl font-semibold mb-4">Recommendations:</h4>
        <ul className="space-y-3">
          {recommendations.map((rec, index) => (
            <li key={index} className="flex items-center text-gray-700">
              <CheckCircle className="h-5 w-5 text-green-500 mr-2" />
              {rec}
            </li>
          ))}
        </ul>
        
        <button
          onClick={startNewAssessment}
          className="mt-6 bg-brown-600 text-white py-2 px-4 rounded-md hover:bg-brown-700"
        >
          Start New Assessment
        </button>
      </div>
    );
  };

  const renderAssessmentForm = () => {
    switch (activeAssessment) {
      case 'skills':
        return renderSkillsForm();
      case 'attrition':
        return renderAttritionForm();
      case 'experience':
        return renderExperienceForm();
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="flex flex-col md:flex-row">
        <div className="w-full md:w-1/2 bg-blue-100 h-[400px] flex items-center justify-center">
        <img src="\src\assets\pic1.avif"  className="w-full h-auto object-cover" />

        </div>
        <div className="w-full md:w-1/2 bg-gray-50 p-12 flex flex-col justify-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">workForce Insights</h1>
          <p className="text-gray-600 text-lg mb-8">
            Revolutionize your job search with expert guidance. Get unique insights into your fit for roles and reduce attrition risk.
          </p>
          <button 
            onClick={handleGetStarted}
            className="bg-brown-600 hover:bg-brown-700 text-white px-8 py-3 rounded-md w-fit"
          >
            Get Started
          </button>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 px-8">
        <h2 className="text-4xl font-bold text-center mb-16">Free Assessment Services</h2>
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Skills Evaluation Card */}
          <div className="rounded-lg overflow-hidden">
          <div className="bg-green-100 h-64 flex items-center justify-center overflow-hidden">
  <img src="/src/assets/pic2.jpeg" className="w-full h-full object-cover" alt="Service Image" />
</div>

            <div className="bg-gray-50 p-6">
              <h3 className="text-2xl font-bold mb-4">Skills Evaluation</h3>
              <p className="text-gray-600 mb-4">Free Assessment</p>
              <button 
                onClick={() => {
                  setActiveAssessment('skills');
                  setShowResults(false);
                }}
                className="bg-brown-600 hover:bg-brown-700 text-white px-6 py-2 rounded-md"
              >
                Start Assessment
              </button>
            </div>
          </div>

          {/* Attrition Prediction Card */}
          <div className="rounded-lg overflow-hidden">
          <div className="bg-green-100 h-64 flex items-center justify-center overflow-hidden">
  <img src="/src/assets/attrition.jpg" className="w-full h-full object-cover" alt="Service Image" />
</div>
            <div className="bg-gray-50 p-6">
              <h3 className="text-2xl font-bold mb-4">Attrition Prediction</h3>
              <p className="text-gray-600 mb-4">Free Assessment</p>
              <button 
                onClick={() => {
                  setActiveAssessment('attrition');
                  setShowResults(false);
                }}
                className="bg-brown-600 hover:bg-brown-700 text-white px-6 py-2 rounded-md"
              >
                Start Assessment
              </button>
            </div>
          </div>

          {/* Experience Assessment Card */}
          <div className="rounded-lg overflow-hidden">
          <div className="bg-green-100 h-64 flex items-center justify-center overflow-hidden">
  <img src="/src/assets/pic4.webp" className="w-full h-full object-cover" alt="Service Image" />
</div>
            <div className="bg-gray-50 p-6">
              <h3 className="text-2xl font-bold mb-4">Experience Assessment</h3>
              <p className="text-gray-600 mb-4">Free Assessment</p>
              <button 
                onClick={() => {
                  setActiveAssessment('experience');
                  setShowResults(false);
                }}
                className="bg-brown-600 hover:bg-brown-700 text-white px-6 py-2 rounded-md"
              >
                Start Assessment
              </button>
            </div>
          </div>
        </div>

        {/* Assessment Forms */}
        {activeAssessment && (
          <div className="max-w-2xl mx-auto mt-16 p-8 bg-white rounded-lg shadow-lg">
            <h3 className="text-2xl font-bold mb-6">
              {activeAssessment === 'skills' && 'Skills Evaluation'}
              {activeAssessment === 'attrition' && 'Attrition Prediction'}
              {activeAssessment === 'experience' && 'Experience Assessment'}
            </h3>
            {renderAssessmentForm()}
          </div>
        )}

        {/* Results Section */}
        {showResults && renderResults()}
      </section>

      {/* Mission Section */}
      <section className="flex flex-col md:flex-row">
  {/* Left Side - Image */}
  <div className="w-full md:w-1/2 h-[400px] flex items-center justify-center overflow-hidden">
    <img src="/src/assets/pic5.jpg" className="w-full h-full object-cover" alt="Hero Image" />
  </div>

  {/* Right Side - Text Content */}
  <div className="w-full md:w-1/2 bg-gray-50 p-12 flex flex-col justify-center">
  <h2 className="text-4xl font-bold mb-6 mt-[-10px]">Our Project Mission</h2>


    <div className="mb-8">
      <h3 className="text-2xl font-bold mb-4">What We Offer</h3>
      <p className="text-gray-600">
        We are dedicated to helping students and employees make informed career choices through accurate skill evaluation.
      </p>
    <br></br>
      <h3 className="text-2xl font-bold mb-4">Our Vision</h3>
      <p className="text-gray-600">
        Our goal is to empower individuals by providing them with the tools to succeed in their professional endeavors, 
        leading to higher job satisfaction and reduced attrition rates.
      </p>
    </div>

    <button 
      onClick={handleExploreMore}
      className="bg-brown-600 hover:bg-brown-700 text-white px-8 py-3 rounded-md w-fit"
    >
      Explore More
    </button>
  </div>
</section>

    </div>
  );
}

export default App;