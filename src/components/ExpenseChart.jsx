import React, { useMemo } from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';
import { motion } from 'framer-motion';

const ExpenseChart = ({ expenses }) => {
  const categoryData = useMemo(() => {
    const categoryMap = {};
    
    expenses.forEach((expense) => {
      const category = expense.category || 'Other';
      if (categoryMap[category]) {
        categoryMap[category] += expense.amount;
      } else {
        categoryMap[category] = expense.amount;
      }
    });

    return Object.entries(categoryMap).map(([name, value]) => ({
      name,
      value: parseFloat(value.toFixed(2)),
    }));
  }, [expenses]);

  const COLORS = [
    '#A8E6CF', // mint-green
    '#87CEEB', // sky-blue
    '#FFB6C1', // light pink
    '#DDA0DD', // plum
    '#F0E68C', // khaki
    '#98D8C8', // mint
    '#FFDAB9', // peach
    '#B0C4DE', // light steel blue
  ];

  const totalExpenses = useMemo(() => {
    return expenses.reduce((sum, expense) => sum + expense.amount, 0);
  }, [expenses]);

  if (expenses.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8 text-center"
      >
        <p className="text-gray-500 dark:text-gray-400 text-lg">
          No data available for chart. Add expenses to see the breakdown!
        </p>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3 }}
      className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6"
    >
      <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-4">
        Category-wise Summary
      </h2>
      
      <div className="mb-4">
        <p className="text-3xl font-bold text-gray-800 dark:text-white">
          {new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD',
          }).format(totalExpenses)}
        </p>
        <p className="text-sm text-gray-500 dark:text-gray-400">Total Expenses</p>
      </div>

      {categoryData.length > 0 && (
        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie
              data={categoryData}
              cx="50%"
              cy="50%"
              labelLine={false}
              label={({ name, percent }) =>
                `${name}: ${(percent * 100).toFixed(0)}%`
              }
              outerRadius={100}
              fill="#8884d8"
              dataKey="value"
            >
              {categoryData.map((entry, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={COLORS[index % COLORS.length]}
                />
              ))}
            </Pie>
            <Tooltip
              formatter={(value) =>
                new Intl.NumberFormat('en-US', {
                  style: 'currency',
                  currency: 'USD',
                }).format(value)
              }
              contentStyle={{
                backgroundColor: 'rgba(255, 255, 255, 0.95)',
                border: '1px solid #e5e7eb',
                borderRadius: '8px',
              }}
            />
            <Legend
              wrapperStyle={{ paddingTop: '20px' }}
              formatter={(value) => value}
            />
          </PieChart>
        </ResponsiveContainer>
      )}

      <div className="mt-6 space-y-2">
        {categoryData.map((item, index) => (
          <motion.div
            key={item.name}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            className="flex justify-between items-center p-3 bg-gray-50 dark:bg-gray-700 rounded-lg"
          >
            <div className="flex items-center gap-3">
              <div
                className="w-4 h-4 rounded-full"
                style={{ backgroundColor: COLORS[index % COLORS.length] }}
              />
              <span className="text-gray-800 dark:text-white font-medium">
                {item.name}
              </span>
            </div>
            <span className="text-gray-800 dark:text-white font-semibold">
              {new Intl.NumberFormat('en-US', {
                style: 'currency',
                currency: 'USD',
              }).format(item.value)}
            </span>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default ExpenseChart;

