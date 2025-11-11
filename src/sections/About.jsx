import { motion } from 'framer-motion';

const About = () => {
  const experiences = [
    {
      title: 'Senior Blockchain Developer',
      company: 'Tech Company',
      period: '2022 - Present',
      description: 'Leading development of DeFi protocols and smart contract systems.',
    },
    {
      title: 'AI Engineer',
      company: 'AI Startup',
      period: '2020 - 2022',
      description: 'Developed machine learning models for financial prediction and trading systems.',
    },
    {
      title: 'Full Stack Developer',
      company: 'Software Agency',
      period: '2018 - 2020',
      description: 'Built web applications using React, Node.js, and modern JavaScript frameworks.',
    },
  ];

  const education = [
    {
      degree: 'Master of Science in Computer Science',
      institution: 'University Name',
      period: '2016 - 2018',
      description: 'Specialized in Artificial Intelligence and Distributed Systems. Thesis on blockchain consensus algorithms.',
    },
    {
      degree: 'Bachelor of Science in Computer Engineering',
      institution: 'University Name',
      period: '2012 - 2016',
      description: 'Focus on software engineering, data structures, and algorithms. Graduated with honors.',
    },
  ];

  const interests = [
    'Decentralized Finance (DeFi)',
    'Machine Learning & Deep Learning',
    'Smart Contract Security',
    'NFT & Web3 Technologies',
    'Cryptocurrency Trading',
    'Open Source Development',
  ];

  return (
    <section id="about" className="py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gradient">About Me</h2>
          <p className="text-xl text-gray-600">
            Passionate developer at the intersection of blockchain and artificial intelligence
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Profile Image & Bio */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-1"
          >
            <div className="bg-gradient-to-br from-blue-100 to-purple-100 rounded-2xl p-8 text-center">
              <div className="w-48 h-48 mx-auto mb-6 rounded-full bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center text-6xl text-white shadow-lg">
                👨‍💻
              </div>
              <h3 className="text-2xl font-bold text-gray-900">Developer</h3>
              <p className="text-gray-700">
                I'm a blockchain and AI developer with a passion for building innovative solutions
                that combine the power of decentralized technology with cutting-edge artificial intelligence.
                My expertise spans smart contract development, DeFi protocols, machine learning models,
                and full-stack web applications.
              </p>
            </div>
          </motion.div>

          {/* Experience */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="lg:col-span-2"
          >
            <h3 className="text-3xl font-bold mb-5 text-gray-900">Experience</h3>
            <div className="space-y-6">
              {experiences.map((exp, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl p-6 border-l-4 border-blue-500"
                >
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-2">
                    <h4 className="text-xl font-semibold text-gray-900">{exp.title}</h4>
                    <span className="text-blue-600 font-medium">{exp.period}</span>
                  </div>
                  <p className="text-purple-600 font-medium mb-2">{exp.company}</p>
                  <p className="text-gray-700">{exp.description}</p>
                </motion.div>
              ))}
            </div>

            <h3 className="text-3xl font-bold mb-5 mt-12 text-gray-900">Education</h3>
            <div className="space-y-6 mb-12">
              {education.map((edu, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-gradient-to-r from-purple-50 to-blue-50 rounded-xl p-6 border-l-4 border-purple-500"
                >
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-2">
                    <h4 className="text-xl font-semibold text-gray-900">{edu.degree}</h4>
                    <span className="text-purple-600 font-medium">{edu.period}</span>
                  </div>
                  <p className="text-blue-600 font-medium mb-2">{edu.institution}</p>
                  <p className="text-gray-700">{edu.description}</p>
                </motion.div>
              ))}
            </div>

            <h3 className="text-3xl font-bold mb-5 text-gray-900">Interests</h3>
            <div className="flex flex-wrap gap-3">
              {interests.map((interest, index) => (
                <motion.span
                  key={index}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05 }}
                  className="px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-full text-sm font-medium shadow-md"
                >
                  {interest}
                </motion.span>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;

