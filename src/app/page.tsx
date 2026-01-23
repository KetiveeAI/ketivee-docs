import ClientOnly from '@/components/ClientOnly';
import FeatureCard from '@/components/FeatureCard';
import SearchBar from '@/components/SearchBar';
import { Book, Code, Rocket, Users, LifeBuoy } from 'lucide-react';

export default function Home() {
  return (
    <ClientOnly>
      <div className="w-full">
        {/* Hero Section */}
        <div className="text-center py-20 px-4 animate-fade-in">
          <h1 className="text-5xl md:text-7xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-pink-500 mb-4 animate-fade-in-up">
            Ketivee AI Documentation
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300 mb-10 max-w-2xl mx-auto animate-fade-in-up animation-delay-300">
            Welcome to the central hub for all Ketivee AI products. Find the guides, references, and resources you need to build with our powerful AI tools.
          </p>
          <div className="animate-fade-in-up animation-delay-600">
            <SearchBar />
          </div>
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto px-4 pb-20">
          <div className="animate-zoom-in animation-delay-800">
            <FeatureCard
              href="/docs/quick-start"
              icon={Rocket}
              title="Quick Start"
              description="Get up and running in minutes with our comprehensive getting-started guide."
            />
          </div>
          <div className="animate-zoom-in animation-delay-1000">
            <FeatureCard
              href="/docs/api-reference"
              icon={Code}
              title="API Reference"
              description="Explore the full capabilities of our API with detailed endpoint documentation."
            />
          </div>
          <div className="animate-zoom-in animation-delay-1200">
            <FeatureCard
              href="/cosmos"
              icon={Users}
              title="Cosmos"
              description="Join our Cosmos community to ask questions, share your projects, and get support."
            />
          </div>
          <div className="animate-zoom-in animation-delay-1400">
            <FeatureCard
              href="/docs/ketmail-user-guide"
              icon={Book}
              title="Ketmail User Guide"
              description="Learn how to use our secure and intelligent email platform for businesses."
            />
          </div>
          <div className="animate-zoom-in animation-delay-1600">
            <FeatureCard
              href="/docs/help"
              icon={LifeBuoy}
              title="Help & Tutorials"
              description="Find tutorials and installation guides for various applications and tools."
            />
          </div>
        </div>
      </div>
    </ClientOnly>
  );
}
