import React from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import SimpleAITest from '@/components/SimpleAITest';

const AIPage: React.FC = () => {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">AI Content Assistant</h1>
          <p className="mt-2 text-gray-600">
            Generate engaging content and creative ideas for your marketing campaigns using AI-powered tools.
          </p>
        </div>

        {/* AI Content Generation Tools */}
        <SimpleAITest />
      </div>
    </DashboardLayout>
  );
};

export default AIPage;
