import { motion } from 'framer-motion';
import { skills } from '../data/skills';

const Skills = () => {
  const categories = ['Blockchain', 'Frontend', 'Backend', 'AI/ML'];
  const skillsByCategory = categories.reduce((acc, category) => {
    acc[category] = skills.filter((skill) => skill.category === category);
    return acc;
  }, {});

  // Get first letter icon for each skill
  const getSkillIcon = (skillName) => {
    return (
      <div className="w-full h-full rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-bold text-sm">
        {skillName.charAt(0)}
      </div>
    );
  };

  const PieChart = ({ skill, index }) => {
    const size = 120;
    const radius = 50;
    const strokeWidth = 12;
    const circumference = 2 * Math.PI * radius;
    const percentage = skill.level / 100;
    const strokeDasharray = circumference;
    const strokeDashoffset = circumference * (1 - percentage);
    // Sanitize skill name for gradient ID (replace spaces and special chars)
    const sanitizedName = skill.name.replace(/[^a-zA-Z0-9]/g, '-');
    const gradientId = `pie-gradient-${sanitizedName}-${index}`;

    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: index * 0.1 }}
        className="flex flex-col items-center w-full"
      >
        <div className="relative" style={{ width: size, height: size }}>
          <svg width={size} height={size} className="transform -rotate-90">
            <defs>
              <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#3b82f6" />
                <stop offset="100%" stopColor="#9333ea" />
              </linearGradient>
            </defs>
            {/* Background circle */}
            <circle
              cx={size / 2}
              cy={size / 2}
              r={radius}
              fill="none"
              stroke="#e5e7eb"
              strokeWidth={strokeWidth}
            />
            {/* Progress circle */}
            <motion.circle
              cx={size / 2}
              cy={size / 2}
              r={radius}
              fill="none"
              stroke={`url(#${gradientId})`}
              strokeWidth={strokeWidth}
              strokeDasharray={strokeDasharray}
              initial={{ strokeDashoffset: circumference }}
              whileInView={{ strokeDashoffset }}
              viewport={{ once: true }}
              transition={{ duration: 1.5, delay: index * 0.1 }}
              strokeLinecap="round"
            />
          </svg>
          {/* Center content */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center">
              <div className="text-blue-600 mb-1 flex justify-center items-center" style={{ width: '32px', height: '32px' }}>
                <div className="w-full h-full flex items-center justify-center overflow-hidden">
                  {getSkillIcon(skill.name)}
                </div>
              </div>
              <span className="text-sm font-bold text-gray-900">{skill.level}%</span>
            </div>
          </div>
        </div>
        <span className="font-semibold text-gray-900 mt-2 text-sm text-center">{skill.name}</span>
      </motion.div>
    );
  };

  return (
    <section id="skills" className="py-20 bg-gradient-to-br from-blue-50 to-purple-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gradient">Skills</h2>
          <p className="text-xl text-gray-600">
            Advanced expertise in blockchain, AI, and modern web technologies
          </p>
        </motion.div>

        {/* Pie Charts - All Devices */}
        {categories.map((category, catIndex) => (
          <motion.div
            key={category}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: catIndex * 0.2 }}
            className="mb-8 lg:mb-12"
          >
            <h3 className="text-xl lg:text-2xl font-bold text-gray-900 mb-4 lg:mb-8 text-center">{category}</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-2 md:gap-4 lg:gap-4 xl:gap-8">
              {skillsByCategory[category].map((skill, index) => (
                <PieChart 
                  key={skill.name} 
                  skill={skill} 
                  index={index} 
                  isMobile={false}
                />
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Skills;



