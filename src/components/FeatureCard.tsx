import React from 'react';
import { LucideIcon } from 'lucide-react';

interface FeatureCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  href: string;
}

const FeatureCard: React.FC<FeatureCardProps> = ({ icon: Icon, title, description, href }) => {
  return (
    <a href={href} className="block bg-card-light dark:bg-card-dark/50 rounded-2xl shadow-lg p-6 border-2 border-transparent hover:border-purple-500 hover:scale-105 transition-all duration-300">
      <div className="flex items-center mb-4">
        <div className="p-2 bg-purple-500/20 rounded-lg mr-4">
          <Icon className="text-purple-500" size={24} />
        </div>
        <h3 className="text-xl font-semibold text-text-light dark:text-text-dark">{title}</h3>
      </div>
      <p className="text-gray-600 dark:text-gray-400">{description}</p>
    </a>
  );
};

export default FeatureCard;
