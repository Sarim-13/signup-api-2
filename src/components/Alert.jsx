import React from 'react';
import { CheckCircle, XCircle, AlertCircle } from 'lucide-react';

const Alert = ({ type = 'info', message, onClose }) => {
  const alertConfig = {
    success: {
      bgColor: 'bg-green-50 border-green-200',
      textColor: 'text-green-800',
      icon: CheckCircle,
      iconColor: 'text-green-600'
    },
    error: {
      bgColor: 'bg-red-50 border-red-200',
      textColor: 'text-red-800',
      icon: XCircle,
      iconColor: 'text-red-600'
    },
    warning: {
      bgColor: 'bg-yellow-50 border-yellow-200',
      textColor: 'text-yellow-800',
      icon: AlertCircle,
      iconColor: 'text-yellow-600'
    },
    info: {
      bgColor: 'bg-blue-50 border-blue-200',
      textColor: 'text-blue-800',
      icon: AlertCircle,
      iconColor: 'text-blue-600'
    }
  };

  const config = alertConfig[type];
  const Icon = config.icon;

  return (
    <div className={`border rounded-lg p-4 flex items-start space-x-3 ${config.bgColor}`}>
      <Icon size={20} className={`flex-shrink-0 mt-0.5 ${config.iconColor}`} />
      <div className="flex-1">
        <p className={`text-sm font-medium ${config.textColor}`}>{message}</p>
      </div>
      {onClose && (
        <button
          onClick={onClose}
          className={`flex-shrink-0 ${config.textColor} hover:opacity-75 transition-opacity`}
        >
          <XCircle size={16} />
        </button>
      )}
    </div>
  );
};

export default Alert;