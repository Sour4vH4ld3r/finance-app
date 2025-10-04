import React from 'react';
import Card from '../ui/Card';

const StatCard = ({ title, value, icon: Icon, iconColor = 'text-indigo-600', trend }) => {
  return (
    <Card>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-gray-500 text-sm mb-1">{title}</p>
          <p className={`text-2xl font-bold ${iconColor}`}>{value}</p>
          {trend && (
            <p className={`text-xs mt-1 ${trend > 0 ? 'text-green-600' : 'text-red-600'}`}>
              {trend > 0 ? '+' : ''}{trend}% from last month
            </p>
          )}
        </div>
        {Icon && <Icon className={`w-10 h-10 ${iconColor}`} />}
      </div>
    </Card>
  );
};

export default StatCard;
