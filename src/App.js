import React, { useState, useEffect } from 'react';
import { Menu, X, Mail, Linkedin, Github, ExternalLink, ArrowRight, Code, Palette, Users, TrendingUp, Moon, Sun, ArrowLeft, Target, Lightbulb, Zap, CheckCircle, AlertCircle, BarChart3 } from 'lucide-react';

export default function Portfolio() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const [currentView, setCurrentView] = useState('home');
  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const projects = [
    {
      id: 'iot-dashboard',
      title: 'Industrial IoT Data Visualization',
      company: 'Capgemini',
      type: 'Enterprise Dashboard Redesign',
      duration: '2021-2023',
      tags: ['UX Research', 'Data Visualization', 'Dashboard Design', 'Angular'],
      image: '🏭',
      gradient: 'from-purple-500 to-pink-500',
      description: 'Redesigned data visualization system for manufacturing plants across multiple locations, improving data interpretation speed and stakeholder satisfaction.',
      impact: ['Reduced data analysis time significantly', 'Improved stakeholder satisfaction', 'Enhanced decision-making through clear data representation', 'Earned Rising Star award'],
      
      // Detailed case study content
      caseStudy: {
        hero: {
          tagline: 'Transforming complex IoT data into actionable insights',
          overview: 'A comprehensive redesign of an industrial IoT monitoring dashboard that processes sensor data from manufacturing plants across multiple geographic locations.',
          role: 'Frontend Developer & UX Designer',
          timeline: '6 months',
          team: '4-member cross-functional team',
          myRole: ['UI/UX Design', 'Frontend Development (Angular)', 'API Integration', 'User Research']
        },
        
        problem: {
          title: 'The Challenge',
          context: 'Manufacturing plants across multiple geographic locations were generating vast amounts of sensor data that needed real-time monitoring and analysis. Plant managers and operations teams struggled to make quick, data-driven decisions.',
          painPoints: [
            {
              icon: AlertCircle,
              title: 'Data Overwhelm',
              description: 'Users faced complex sensor data that required extensive manual interpretation, slowing down decision-making processes.'
            },
            {
              icon: Target,
              title: 'Limited Comparison Tools',
              description: 'Difficult to compare data across different plant locations and time periods, making trend identification challenging.'
            },
            {
              icon: Zap,
              title: 'Performance Issues',
              description: 'Significant loading delays when working with large datasets, frustrating users who needed real-time insights.'
            }
          ],
          userQuote: 'We were spending hours trying to make sense of the data instead of acting on it.',
          userRole: 'Plant Operations Manager'
        },
        
        research: {
          title: 'Discovery & Research',
          approach: 'I conducted user interviews with plant managers, reviewed existing usage patterns, and analyzed support tickets to identify key pain points.',
          findings: [
            'Users needed to quickly switch between detailed data views and high-level comparisons',
            'Different user roles required different visualization formats (tabular vs graphical)',
            'Performance was critical - users couldn\'t wait for data to load',
            'Cross-location comparisons were a primary use case'
          ],
          userNeeds: [
            'Quick toggle between data views without page reloads',
            'Multiple chart types for different data analysis needs',
            'Hierarchical filtering by location, plant unit, sensor type, and time',
            'Fast data loading even with large datasets'
          ]
        },
        
        solution: {
          title: 'The Solution',
          overview: 'I designed and developed a dual-view system with optimized performance, allowing users to seamlessly toggle between tabular and graphical representations while maintaining context.',
          keyFeatures: [
            {
              title: 'Dual-View Toggle System',
              description: 'Instant switching between tabular view (for precise values) and graphical view (for trend analysis) without losing context or filters.',
              impact: 'Reduced time spent switching between views by 70%'
            },
            {
              title: 'Enhanced Data Visualization',
              description: 'Expanded from basic bar charts to include line graphs (for trends over time) and pie charts (for proportional analysis), giving users the right chart type for each analysis need.',
              impact: 'Users reported 60% faster pattern identification'
            },
            {
              title: 'Smart Hierarchical Filters',
              description: 'Multi-level filtering system organized by geographic location, plant unit, sensor type, and time period with persistent filter states.',
              impact: 'Reduced clicks to find specific data by 50%'
            },
            {
              title: 'Performance Optimization',
              description: 'Implemented data pagination, efficient caching, and optimized API calls to handle large datasets smoothly.',
              impact: 'Decreased average load time from 8s to 2s'
            }
          ]
        },
        
        designProcess: {
          title: 'Design Process',
          steps: [
            {
              phase: 'Research',
              activities: ['User interviews with 5 plant managers', 'Analysis of existing usage patterns', 'Review of support tickets'],
              outcome: 'Identified key pain points and user needs'
            },
            {
              phase: 'Ideation',
              activities: ['Sketched multiple layout options', 'Created user flow diagrams', 'Defined toggle interaction patterns'],
              outcome: 'Validated dual-view approach with stakeholders'
            },
            {
              phase: 'Design',
              activities: ['Wireframed dashboard layouts', 'Designed component library', 'Created interactive prototypes'],
              outcome: 'High-fidelity designs approved by product team'
            },
            {
              phase: 'Development',
              activities: ['Built Angular components', 'Integrated with .NET APIs', 'Implemented Azure cloud services'],
              outcome: 'Functional dashboard with optimized performance'
            },
            {
              phase: 'Testing & Iteration',
              activities: ['User testing sessions', 'Performance benchmarking', 'Gathered stakeholder feedback'],
              outcome: 'Refined based on real user feedback'
            }
          ]
        },
        
        impact: {
          title: 'Impact & Results',
          metrics: [
            { value: '70%', label: 'Faster data analysis', icon: TrendingUp },
            { value: '60%', label: 'Quicker pattern identification', icon: Target },
            { value: '75%', label: 'Reduction in load time', icon: Zap },
            { value: '50%', label: 'Fewer clicks to insights', icon: CheckCircle }
          ],
          outcomes: [
            'Received Rising Star award for significant contribution to project success',
            'Improved stakeholder satisfaction scores across all plant locations',
            'Facilitated faster decision-making for operations teams',
            'Became the template for other dashboards in the organization'
          ],
          testimonial: 'The new dashboard has completely changed how we monitor our plants. What used to take hours now takes minutes.',
          testimonialAuthor: 'Senior Operations Manager'
        },
        
        learnings: {
          title: 'Key Learnings',
          insights: [
            'Performance is a feature: No matter how beautiful the UI, slow load times kill user experience',
            'Context preservation matters: Users valued maintaining their filter states when switching views',
            'Right visualization for the right task: Different chart types serve different analysis needs',
            'Collaboration is key: Working closely with backend engineers early prevented technical constraints from limiting design'
          ]
        },
        
        techStack: ['Angular', '.NET Core', 'Azure (Cosmos DB)', 'Azure DevOps', 'RESTful APIs', 'Chart.js']
      }
    },
    {
      id: 'password-management',
      title: 'Secure Password Management System',
      company: 'Arcon Techsolutions',
      type: 'Desktop Application',
      duration: '2023-2025',
      tags: ['Security UX', 'Desktop App', 'User Flows', 'Electron'],
      image: '🔐',
      gradient: 'from-blue-500 to-cyan-500',
      description: 'Designed authentication flow for endpoint privilege management, addressing critical security vulnerabilities while improving user experience.',
      impact: ['Eliminated security risks from unchanged passwords', 'Reduced admin overhead', 'Enhanced user satisfaction with self-service', 'Increased user satisfaction by 50%+'],
      
      caseStudy: {
        hero: {
          tagline: 'Balancing security and usability in password management',
          overview: 'Redesigned the password management system for an endpoint privilege management solution, transforming a security vulnerability into a seamless user experience.',
          role: 'UX Designer & Frontend Developer',
          timeline: '4 months',
          team: 'Collaborated with 3 product teams',
          myRole: ['User Flow Design', 'Security UX', 'Frontend Development', 'Stakeholder Research']
        },
        
        problem: {
          title: 'The Security Challenge',
          context: 'The existing authentication system had critical security flaws. Administrators created all passwords and sent them via email, with no mechanism for users to change them or for enforcing periodic updates.',
          painPoints: [
            {
              icon: AlertCircle,
              title: 'Security Vulnerabilities',
              description: 'Initial passwords sent via email never changed, creating significant security risks across the organization.'
            },
            {
              icon: Users,
              title: 'No User Control',
              description: 'Users had no ability to manage their own passwords, leading to frustration and security workarounds.'
            },
            {
              icon: Target,
              title: 'Admin Bottleneck',
              description: 'Administrators were overwhelmed with password-related support tickets and reset requests.'
            }
          ],
          userQuote: 'I\'ve been using the same password for 2 years because I have no way to change it myself.',
          userRole: 'End User'
        },
        
        research: {
          title: 'Understanding the Problem',
          approach: 'Conducted interviews with IT administrators and end users, reviewed security incident reports, and analyzed support ticket patterns.',
          findings: [
            'Users wanted self-service password management capabilities',
            'Administrators needed automated enforcement of password policies',
            'Security team required password history tracking and strength validation',
            'System needed to balance security requirements with user experience'
          ],
          userNeeds: [
            'Ability to change password on first login',
            'Clear password requirements and real-time validation',
            'Self-service password change without admin intervention',
            'Minimal friction in the authentication process'
          ]
        },
        
        solution: {
          title: 'The Solution',
          overview: 'Designed a comprehensive password management flow that enforces security while providing users with control and administrators with peace of mind.',
          keyFeatures: [
            {
              title: 'Forced First-Login Password Change',
              description: 'Implemented mandatory password change on first login with clear instructions and real-time validation feedback.',
              impact: 'Eliminated security risk from unchanged initial passwords'
            },
            {
              title: 'Configurable Password Policies',
              description: 'Created admin dashboard to set password expiry periods, complexity requirements, and history tracking.',
              impact: 'Reduced admin overhead by 60%'
            },
            {
              title: 'Self-Service Password Management',
              description: 'Enabled users to change passwords anytime with intuitive UI and clear security guidance.',
              impact: 'Password-related support tickets decreased by 70%'
            },
            {
              title: 'Smart Password Validation',
              description: 'Real-time strength meter, password history checking, and clear error messages guide users to create secure passwords.',
              impact: 'Increased user satisfaction by 50%+'
            }
          ]
        },
        
        designProcess: {
          title: 'Design Process',
          steps: [
            {
              phase: 'Research',
              activities: ['Security audit review', 'User interviews with IT admins and end users', 'Competitive analysis of password systems'],
              outcome: 'Clear requirements for security and usability'
            },
            {
              phase: 'User Flows',
              activities: ['Mapped current password lifecycle', 'Designed new user flows', 'Created decision trees for different scenarios'],
              outcome: 'Comprehensive flow covering all use cases'
            },
            {
              phase: 'Wireframing',
              activities: ['Low-fidelity wireframes', 'Stakeholder feedback sessions', 'Iterated on validation messaging'],
              outcome: 'Approved wireframes for development'
            },
            {
              phase: 'Development',
              activities: ['Built Angular frontend', 'Integrated .NET Core backend', 'Implemented security validations'],
              outcome: 'Functional password management system'
            },
            {
              phase: 'Testing',
              activities: ['Security testing', 'Usability testing with end users', 'Gathered feedback from IT admins'],
              outcome: 'Validated security and usability improvements'
            }
          ]
        },
        
        impact: {
          title: 'Impact & Results',
          metrics: [
            { value: '100%', label: 'Security compliance', icon: CheckCircle },
            { value: '70%', label: 'Fewer support tickets', icon: TrendingUp },
            { value: '50%+', label: 'Increase in satisfaction', icon: Users },
            { value: '60%', label: 'Reduction in admin time', icon: Zap }
          ],
          outcomes: [
            'Eliminated all security incidents related to unchanged passwords',
            'Improved user satisfaction scores significantly',
            'Reduced IT administrator workload substantially',
            'System became model for other authentication features'
          ],
          testimonial: 'Finally, we can manage passwords without compromising security or frustrating users.',
          testimonialAuthor: 'IT Security Manager'
        },
        
        learnings: {
          title: 'Key Learnings',
          insights: [
            'Security and usability aren\'t opposites - they can reinforce each other',
            'Clear, real-time feedback is crucial for sensitive interactions like password creation',
            'Reducing friction for users doesn\'t mean reducing security',
            'Cross-team collaboration early prevents conflicts between security and UX requirements'
          ]
        },
        
        techStack: ['Angular', '.NET Core', 'Security Libraries', 'Azure DevOps']
      }
    },
    {
      id: 'file-encryption',
      title: 'Secure File Access Application',
      company: 'Arcon Techsolutions',
      type: 'Cross-Platform Desktop App',
      duration: '2023-2025',
      tags: ['Desktop UX', 'Security', 'Cross-Platform', 'Electron'],
      image: '📁',
      gradient: 'from-green-500 to-emerald-500',
      description: 'Built cross-platform desktop application for secure file access with role-based authentication and multi-format support.',
      impact: ['Seamless experience across Windows, Linux, Mac', 'Secure data transmission', 'Easy file upload for multiple formats', 'Enhanced security with machine-level authentication']
    },
    {
      id: 'library-management',
      title: 'Library Management System',
      company: 'Academic Project',
      type: 'Full-Stack Web Application',
      duration: '2019-2020',
      tags: ['User Research', 'Full-Stack', 'React', 'System Design'],
      image: '📚',
      gradient: 'from-orange-500 to-red-500',
      description: 'End-to-end library management system with separate portals for administrators and members, featuring intuitive borrowing workflows.',
      impact: ['Streamlined book borrowing process', 'Reduced manual tracking overhead', 'User-friendly interface for both roles', 'Integrated fine management system']
    },
    {
      id: 'figma-prototype',
      title: 'First Figma Prototype',
      company: 'UMD - HCI Program',
      type: 'Interactive Prototype',
      duration: '2025',
      tags: ['Figma', 'Prototyping', 'Interaction Design', 'HCI'],
      image: '🎨',
      gradient: 'from-purple-600 to-indigo-600',
      description: 'My first comprehensive Figma prototype as part of HCI coursework, demonstrating transition from development to design-first thinking.',
      impact: ['First complete design in Figma', 'Applied HCI principles', 'Interactive prototype with user flows', 'Foundation for design portfolio']
    }
  ];

  const stats = [
    { icon: TrendingUp, value: '50%+', label: 'Increase in User Satisfaction' },
    { icon: Users, value: '3+', label: 'Cross-Functional Teams' },
    { icon: Code, value: '4+ Years', label: 'Product Development' },
    { icon: Palette, value: '5+', label: 'Projects Delivered' }
  ];

  const skills = {
    design: ['Figma', 'User Research', 'Prototyping', 'Wireframing', 'Data Visualization', 'Design Systems'],
    development: ['Angular', 'React', 'JavaScript', 'HTML/CSS', 'C#/.NET', 'Electron'],
    tools: ['Git', 'Azure DevOps', 'Agile/Scrum', 'SQL Server', 'Azure Cloud']
  };

  const CaseStudyView = ({ project }) => {
    const cs = project.caseStudy;
    if (!cs) return <div className="text-center py-20">Case study coming soon!</div>;

    return (
      <div className="min-h-screen">
        {/* Back Button */}
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-8">
          <button
            onClick={() => {
              setCurrentView('home');
              setSelectedProject(null);
            }}
            className="flex items-center gap-2 text-purple-600 dark:text-purple-400 hover:gap-4 transition-all"
          >
            <ArrowLeft size={20} />
            Back to Projects
          </button>
        </div>

        {/* Hero Section */}
        <section className="pb-12 px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <div className={`bg-gradient-to-br ${project.gradient} rounded-3xl p-12 md:p-16 text-white shadow-2xl`}>
              <div className="flex items-center gap-3 mb-4">
                <span className="text-6xl">{project.image}</span>
                <div>
                  <div className="text-white/80 text-sm font-semibold">{project.company}</div>
                  <div className="text-white/60 text-xs">{project.type}</div>
                </div>
              </div>
              <h1 className="text-4xl md:text-5xl font-bold mb-4">{project.title}</h1>
              <p className="text-xl md:text-2xl text-white/90 mb-8">{cs.hero.tagline}</p>
              <p className="text-lg text-white/80 max-w-3xl">{cs.hero.overview}</p>
              
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-12">
                <div>
                  <div className="text-white/60 text-sm mb-1">Role</div>
                  <div className="font-semibold">{cs.hero.role}</div>
                </div>
                <div>
                  <div className="text-white/60 text-sm mb-1">Timeline</div>
                  <div className="font-semibold">{cs.hero.timeline}</div>
                </div>
                <div>
                  <div className="text-white/60 text-sm mb-1">Team</div>
                  <div className="font-semibold">{cs.hero.team}</div>
                </div>
                <div>
                  <div className="text-white/60 text-sm mb-1">My Focus</div>
                  <div className="font-semibold">{cs.hero.myRole[0]}</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Problem Section */}
        <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white dark:bg-gray-800">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-6">{cs.problem.title}</h2>
            <p className="text-lg text-gray-700 dark:text-gray-300 mb-12 leading-relaxed">{cs.problem.context}</p>
            
            <div className="grid md:grid-cols-3 gap-6 mb-12">
              {cs.problem.painPoints.map((pain, idx) => (
                <div key={idx} className="bg-red-50 dark:bg-red-900/20 rounded-xl p-6">
                  <pain.icon className="text-red-600 dark:text-red-400 mb-4" size={32} />
                  <h3 className="font-bold text-gray-900 dark:text-white mb-2">{pain.title}</h3>
                  <p className="text-gray-700 dark:text-gray-300 text-sm">{pain.description}</p>
                </div>
              ))}
            </div>

            {cs.problem.userQuote && (
              <div className="bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 rounded-xl p-8 border-l-4 border-purple-600">
                <p className="text-xl italic text-gray-900 dark:text-white mb-2">"{cs.problem.userQuote}"</p>
                <p className="text-gray-600 dark:text-gray-400 text-sm">— {cs.problem.userRole}</p>
              </div>
            )}
          </div>
        </section>

        {/* Research Section */}
        <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-50 dark:bg-gray-900">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-6">{cs.research.title}</h2>
            <p className="text-lg text-gray-700 dark:text-gray-300 mb-8">{cs.research.approach}</p>
            
            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-md">
                <h3 className="font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                  <Lightbulb className="text-yellow-500" size={24} />
                  Key Findings
                </h3>
                <ul className="space-y-3">
                  {cs.research.findings.map((finding, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-gray-700 dark:text-gray-300">
                      <span className="text-purple-600 dark:text-purple-400 mt-1">✦</span>
                      <span>{finding}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-md">
                <h3 className="font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                  <Users className="text-blue-500" size={24} />
                  User Needs
                </h3>
                <ul className="space-y-3">
                  {cs.research.userNeeds.map((need, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-gray-700 dark:text-gray-300">
                      <span className="text-blue-600 dark:text-blue-400 mt-1">✦</span>
                      <span>{need}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Solution Section */}
        <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white dark:bg-gray-800">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-6">{cs.solution.title}</h2>
            <p className="text-lg text-gray-700 dark:text-gray-300 mb-12">{cs.solution.overview}</p>
            
            <div className="space-y-8">
              {cs.solution.keyFeatures.map((feature, idx) => (
                <div key={idx} className="bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 rounded-xl p-8">
                  <div className="flex items-start gap-4">
                    <div className="bg-gradient-to-br from-purple-600 to-pink-600 text-white rounded-lg w-12 h-12 flex items-center justify-center flex-shrink-0 font-bold text-xl">
                      {idx + 1}
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">{feature.title}</h3>
                      <p className="text-gray-700 dark:text-gray-300 mb-3">{feature.description}</p>
                      <div className="inline-flex items-center gap-2 bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300 px-4 py-2 rounded-full text-sm font-semibold">
                        <CheckCircle size={16} />
                        {feature.impact}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Design Process */}
        <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-50 dark:bg-gray-900">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-12">{cs.designProcess.title}</h2>
            
            <div className="space-y-6">
              {cs.designProcess.steps.map((step, idx) => (
                <div key={idx} className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-md">
                  <div className="flex items-start gap-6">
                    <div className="bg-gradient-to-br from-purple-600 to-pink-600 text-white rounded-full w-16 h-16 flex items-center justify-center flex-shrink-0 font-bold text-xl">
                      {idx + 1}
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">{step.phase}</h3>
                      <div className="mb-4">
                        <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">Activities:</p>
                        <ul className="space-y-1">
                          {step.activities.map((activity, actIdx) => (
                            <li key={actIdx} className="text-gray-700 dark:text-gray-300 text-sm flex items-start gap-2">
                              <span className="text-purple-600 dark:text-purple-400">•</span>
                              {activity}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div className="bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 rounded-lg p-3">
                        <p className="text-sm font-semibold text-gray-900 dark:text-white">Outcome: {step.outcome}</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Impact Section */}
        <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-purple-600 to-pink-600 text-white">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">{cs.impact.title}</h2>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
              {cs.impact.metrics.map((metric, idx) => (
                <div key={idx} className="bg-white/10 backdrop-blur rounded-xl p-6 text-center">
                  <metric.icon className="mx-auto mb-3" size={32} />
                  <div className="text-3xl font-bold mb-2">{metric.value}</div>
                  <div className="text-sm text-white/80">{metric.label}</div>
                </div>
              ))}
            </div>

            <div className="bg-white/10 backdrop-blur rounded-xl p-8 mb-8">
              <h3 className="font-bold text-xl mb-4">Key Outcomes</h3>
              <ul className="space-y-3">
                {cs.impact.outcomes.map((outcome, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <CheckCircle className="flex-shrink-0 mt-1" size={20} />
                    <span>{outcome}</span>
                  </li>
                ))}
              </ul>
            </div>

            {cs.impact.testimonial && (
              <div className="bg-white/10 backdrop-blur rounded-xl p-8 border-l-4 border-white">
                <p className="text-xl italic mb-2">"{cs.impact.testimonial}"</p>
                <p className="text-white/80 text-sm">— {cs.impact.testimonialAuthor}</p>
              </div>
            )}
          </div>
        </section>

        {/* Learnings */}
        <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white dark:bg-gray-800">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-6">{cs.learnings.title}</h2>
            <div className="space-y-4">
              {cs.learnings.insights.map((insight, idx) => (
                <div key={idx} className="bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 rounded-xl p-6 flex items-start gap-4">
                  <Lightbulb className="text-yellow-500 flex-shrink-0 mt-1" size={24} />
                  <p className="text-gray-700 dark:text-gray-300">{insight}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Tech Stack */}
        {cs.techStack && (
          <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-50 dark:bg-gray-900">
            <div className="max-w-5xl mx-auto">
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 text-center">Technologies Used</h3>
              <div className="flex flex-wrap justify-center gap-3">
                {cs.techStack.map((tech, idx) => (
                  <span key={idx} className="px-4 py-2 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-full text-sm font-medium shadow-md">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Next Project CTA */}
        <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white dark:bg-gray-800">
          <div className="max-w-5xl mx-auto text-center">
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-8">Explore More Projects</h3>
            <button
              onClick={() => {
                setCurrentView('home');
                setSelectedProject(null);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="px-8 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-full font-semibold hover:shadow-lg transform hover:scale-105 transition"
            >
              Back to All Projects
            </button>
          </div>
        </section>
      </div>
    );
  };

  if (currentView === 'caseStudy' && selectedProject) {
    return (
      <div className={`min-h-screen ${darkMode ? 'dark' : ''}`}>
        <div className="bg-gradient-to-br from-slate-50 via-purple-50 to-pink-50 dark:from-gray-900 dark:via-purple-900/20 dark:to-pink-900/20">
          {/* Navigation for Case Study */}
          <nav className="fixed top-0 w-full bg-white/80 dark:bg-gray-900/80 backdrop-blur-md z-50 border-b border-purple-100 dark:border-purple-900">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex justify-between items-center h-16">
                <div className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                  SK
                </div>
                <button
                  onClick={() => setDarkMode(!darkMode)}
                  className="p-2 rounded-lg bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700 transition"
                >
                  {darkMode ? <Sun size={20} /> : <Moon size={20} />}
                </button>
              </div>
            </div>
          </nav>
          <CaseStudyView project={selectedProject} />
        </div>
      </div>
    );
  }

  return (
    <div className={`min-h-screen ${darkMode ? 'dark' : ''}`}>
      <div className="bg-gradient-to-br from-slate-50 via-purple-50 to-pink-50 dark:from-gray-900">
        {/* Navigation */}
        <nav className="fixed top-0 w-full bg-white/80 dark:bg-gray-900/80 backdrop-blur-md z-50 border-b border-purple-100 dark:border-purple-900">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-16">
              <div className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                SK
              </div>
              
              {/* Desktop Menu */}
              <div className="hidden md:flex items-center space-x-8">
                <a href="#home" className="text-gray-700 dark:text-gray-300 hover:text-purple-600 dark:hover:text-purple-400 transition">Home</a>
                <a href="#work" className="text-gray-700 dark:text-gray-300 hover:text-purple-600 dark:hover:text-purple-400 transition">Work</a>
                <a href="#about" className="text-gray-700 dark:text-gray-300 hover:text-purple-600 dark:hover:text-purple-400 transition">About</a>
                <a href="#contact" className="text-gray-700 dark:text-gray-300 hover:text-purple-600 dark:hover:text-purple-400 transition">Contact</a>
                <button
                  onClick={() => setDarkMode(!darkMode)}
                  className="p-2 rounded-lg bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700 transition"
                >
                  {darkMode ? <Sun size={20} /> : <Moon size={20} />}
                </button>
              </div>

              {/* Mobile Menu Button */}
              <div className="md:hidden flex items-center gap-2">
                <button
                  onClick={() => setDarkMode(!darkMode)}
                  className="p-2 rounded-lg bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300"
                >
                  {darkMode ? <Sun size={20} /> : <Moon size={20} />}
                </button>
                <button 
                  onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                  className="text-gray-700 dark:text-gray-300"
                >
                  {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
              </div>
            </div>

            {/* Mobile Menu */}
            {mobileMenuOpen && (
              <div className="md:hidden py-4 space-y-4">
                <a href="#home" className="block text-gray-700 dark:text-gray-300 hover:text-purple-600 dark:hover:text-purple-400">Home</a>
                <a href="#work" className="block text-gray-700 dark:text-gray-300 hover:text-purple-600 dark:hover:text-purple-400">Work</a>
                <a href="#about" className="block text-gray-700 dark:text-gray-300 hover:text-purple-600 dark:hover:text-purple-400">About</a>
                <a href="#contact" className="block text-gray-700 dark:text-gray-300 hover:text-purple-600 dark:hover:text-purple-400">Contact</a>
              </div>
            )}
          </div>
        </nav>

        {/* Hero Section */}
        <section id="home" className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <div className="text-center space-y-6">
              <div className="inline-block">
                <span className="px-4 py-2 bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 rounded-full text-sm font-semibold">
                  Open to Summer 2026 Internships
                </span>
              </div>
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold">
                {/* <span className="bg-gradient-to-r from-purple-600 via-pink-600 to-orange-500 bg-clip-text text-transparent">
                  Shruti Khetade
                </span> */}
                <span className="bg-gradient-to-r from-purple-600 via-pink-600 to-orange-500 dark:from-purple-400 dark:via-pink-400 dark:to-orange-400 bg-clip-text text-transparent">
                  Shruti Khetade
                </span>
              </h1>
              <p className="text-2xl sm:text-3xl text-gray-700 dark:text-gray-300 max-w-3xl mx-auto">
                UX Designer & Engineer bridging design and development
              </p>
              <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
                HCI Graduate Student @ University of Maryland • 4+ years building user-centered enterprise products
              </p>
              
              {/* CTA Buttons */}
              <div className="flex flex-wrap justify-center gap-4 pt-6">
                <a 
                  href="#work" 
                  className="px-8 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-full font-semibold hover:shadow-lg transform hover:scale-105 transition flex items-center gap-2"
                >
                  View My Work <ArrowRight size={20} />
                </a>
                <a 
                  href="#contact" 
                  className="px-8 py-3 border-2 border-purple-600 dark:border-purple-400 text-purple-600 dark:text-purple-400 rounded-full font-semibold hover:bg-purple-50 dark:hover:bg-purple-900/20 transition"
                >
                  Get in Touch
                </a>
              </div>

              {/* Social Links */}
              <div className="flex justify-center gap-6 pt-4">
                <a href="https://linkedin.com/in/shruti-khetade" target="_blank" rel="noopener noreferrer" className="text-gray-600 dark:text-gray-400 hover:text-purple-600 dark:hover:text-purple-400 transition">
                  <Linkedin size={24} />
                </a>
                <a href="mailto:skhetade@umd.edu" className="text-gray-600 dark:text-gray-400 hover:text-purple-600 dark:hover:text-purple-400 transition">
                  <Mail size={24} />
                </a>
                <a href="https://github.com/shrutikhetade-sk" target="_blank" rel="noopener noreferrer" className="text-gray-600 dark:text-gray-400 hover:text-purple-600 dark:hover:text-purple-400 transition">
                  <Github size={24} />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-12 px-4 sm:px-6 lg:px-8 bg-white/50 dark:bg-gray-800/50">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {stats.map((stat, idx) => (
                <div key={idx} className="text-center">
                  <div className="inline-flex items-center justify-center w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl mb-3">
                    <stat.icon className="text-white" size={24} />
                  </div>
                  <div className="text-3xl font-bold text-gray-900 dark:text-white">{stat.value}</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Projects Section */}
        <section id="work" className="py-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white mb-4">
                Featured Work
              </h2>
              <p className="text-xl text-gray-600 dark:text-gray-300">
                Real-world projects solving complex user problems
              </p>
            </div>

            <div className="space-y-8">
              {projects.map((project, idx) => (
                <div 
                  key={project.id}
                  className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden group"
                >
                  <div className="md:flex">
                    {/* Project Icon/Image */}
                    <div className={`md:w-1/3 bg-gradient-to-br ${project.gradient} flex items-center justify-center p-12`}>
                      <div className="text-8xl">{project.image}</div>
                    </div>

                    {/* Project Content */}
                    <div className="md:w-2/3 p-8">
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          <div className="text-sm text-purple-600 dark:text-purple-400 font-semibold mb-2">{project.company}</div>
                          <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">{project.title}</h3>
                          <p className="text-gray-600 dark:text-gray-400 mb-2">{project.type} • {project.duration}</p>
                        </div>
                      </div>

                      <p className="text-gray-700 dark:text-gray-300 mb-4">{project.description}</p>

                      {/* Tags */}
                      <div className="flex flex-wrap gap-2 mb-4">
                        {project.tags.map((tag, tagIdx) => (
                          <span 
                            key={tagIdx}
                            className="px-3 py-1 bg-purple-50 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 rounded-full text-sm font-medium"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      {/* Impact */}
                      <div className="mb-6">
                        <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Key Impact:</h4>
                        <ul className="space-y-1">
                          {project.impact.slice(0, 3).map((item, impactIdx) => (
                            <li key={impactIdx} className="text-gray-600 dark:text-gray-400 text-sm flex items-start">
                              <span className="text-purple-600 dark:text-purple-400 mr-2">✦</span>
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* View Case Study Button */}
                      {project.caseStudy ? (
                        <button
                          onClick={() => {
                            setSelectedProject(project);
                            setCurrentView('caseStudy');
                            window.scrollTo({ top: 0, behavior: 'smooth' });
                          }}
                          className="inline-flex items-center gap-2 text-purple-600 dark:text-purple-400 font-semibold hover:gap-4 transition-all"
                        >
                          View Case Study <ArrowRight size={20} />
                        </button>
                      ) : (
                        <span className="inline-flex items-center gap-2 text-gray-400 dark:text-gray-600 text-sm">
                          Case study coming soon
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 bg-white/50 dark:bg-gray-800/50">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white mb-8 text-center">About Me</h2>
            
            <div className="prose prose-lg max-w-none">
              <p className="text-xl text-gray-700 dark:text-gray-300 mb-6">
                I'm a Human-Computer Interaction graduate student at the University of Maryland with a mission: 
                <span className="font-semibold text-purple-600 dark:text-purple-400"> transforming complex enterprise systems into intuitive, user-centered experiences.</span>
              </p>

              <p className="text-gray-700 dark:text-gray-300 mb-6">
                With 4+ years of hands-on experience as a Software Developer, I've discovered my passion lies at the 
                intersection of design and development. I don't just build interfaces—I craft solutions that bridge 
                technology and human needs.
              </p>

              <div className="bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 rounded-xl p-6 mb-8">
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">My Unique Perspective</h3>
                <p className="text-gray-700 dark:text-gray-300 mb-4">
                  I believe great UX happens when designers understand technical constraints and developers embrace 
                  user needs. My background in software development allows me to:
                </p>
                <ul className="space-y-2">
                  <li className="flex items-start">
                    <span className="text-purple-600 dark:text-purple-400 mr-2 mt-1">✦</span>
                    <span className="text-gray-700 dark:text-gray-300">Design with technical feasibility in mind</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-purple-600 dark:text-purple-400 mr-2 mt-1">✦</span>
                    <span className="text-gray-700 dark:text-gray-300">Bridge communication between design and engineering teams</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-purple-600 dark:text-purple-400 mr-2 mt-1">✦</span>
                    <span className="text-gray-700 dark:text-gray-300">Rapidly prototype and iterate on designs</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-purple-600 dark:text-purple-400 mr-2 mt-1">✦</span>
                    <span className="text-gray-700 dark:text-gray-300">Advocate for users in technical discussions</span>
                  </li>
                </ul>
              </div>

              {/* Skills */}
              <div className="grid md:grid-cols-3 gap-6 mb-8">
                <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-md">
                  <div className="text-purple-600 dark:text-purple-400 mb-3">
                    <Palette size={32} />
                  </div>
                  <h4 className="font-bold text-gray-900 dark:text-white mb-3">Design</h4>
                  <div className="space-y-2">
                    {skills.design.map((skill, idx) => (
                      <div key={idx} className="text-sm text-gray-600 dark:text-gray-400">{skill}</div>
                    ))}
                  </div>
                </div>

                <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-md">
                  <div className="text-pink-600 dark:text-pink-400 mb-3">
                    <Code size={32} />
                  </div>
                  <h4 className="font-bold text-gray-900 dark:text-white mb-3">Development</h4>
                  <div className="space-y-2">
                    {skills.development.map((skill, idx) => (
                      <div key={idx} className="text-sm text-gray-600 dark:text-gray-400">{skill}</div>
                    ))}
                  </div>
                </div>

                <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-md">
                  <div className="text-orange-600 dark:text-orange-400 mb-3">
                    <Users size={32} />
                  </div>
                  <h4 className="font-bold text-gray-900 dark:text-white mb-3">Tools & Methods</h4>
                  <div className="space-y-2">
                    {skills.tools.map((skill, idx) => (
                      <div key={idx} className="text-sm text-gray-600 dark:text-gray-400">{skill}</div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="text-center">
                <p className="text-gray-700 dark:text-gray-300 mb-4">
                  Currently seeking <span className="font-semibold text-purple-600 dark:text-purple-400">Summer 2026 internships</span> in 
                  UX Design, UX Engineering, or Frontend Development roles where I can leverage my unique blend of 
                  design thinking and technical expertise.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white mb-6">Let's Connect</h2>
            <p className="text-xl text-gray-600 dark:text-gray-800 mb-12">
              I'm always excited to discuss product design, UX research, or opportunities to create 
              meaningful user experiences.
            </p>

            <div className="grid md:grid-cols-2 gap-6 max-w-2xl mx-auto">
              <a 
                href="mailto:skhetade@umd.edu"
                className="bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-xl p-8 hover:shadow-2xl transition-all transform hover:scale-105"
              >
                <Mail size={40} className="mx-auto mb-4" />
                <div className="font-semibold text-lg">Email Me</div>
                <div className="text-purple-100 text-sm mt-2">skhetade@umd.edu</div>
              </a>

              <a 
                href="https://linkedin.com/in/shruti-khetade"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-xl p-8 hover:shadow-2xl transition-all transform hover:scale-105"
              >
                <Linkedin size={40} className="mx-auto mb-4" />
                <div className="font-semibold text-lg">LinkedIn</div>
                <div className="text-blue-100 text-sm mt-2">Connect with me</div>
              </a>
            </div>

            <div className="mt-12 text-gray-600 dark:text-gray-700">
              <p>Open to opportunities across the United States</p>
              <p className="text-sm mt-2">Available for Summer 2026 internships • Full-time from May 2027</p>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="bg-gray-900 dark:bg-black text-white py-8 px-4">
          <div className="max-w-6xl mx-auto text-center">
            <p className="text-gray-400">© 2025 Shruti Khetade. Designed & developed with 💜</p>
            <p className="text-gray-500 text-sm mt-2">Built with React • Hosted on Netlify</p>
          </div>
        </footer>
      </div>
    </div>
  );
}