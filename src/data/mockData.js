export const CATEGORIES = [
  'Food & Dining',
  'Transportation',
  'Shopping',
  'Entertainment',
  'Health & Fitness',
  'Bills & Utilities',
  'Travel',
  'Education',
  'Salary',
  'Freelance',
  'Investment',
  'Other',
];

export const CATEGORY_COLORS = {
  'Food & Dining': '#f97316',
  'Transportation': '#3b82f6',
  'Shopping': '#ec4899',
  'Entertainment': '#a855f7',
  'Health & Fitness': '#22c55e',
  'Bills & Utilities': '#ef4444',
  'Travel': '#06b6d4',
  'Education': '#eab308',
  'Salary': '#10b981',
  'Freelance': '#6366f1',
  'Investment': '#14b8a6',
  'Other': '#64748b',
};

let _id = 1;
const id = () => String(_id++);

export const INITIAL_TRANSACTIONS = [
  // January
  { id: id(), date: '2025-01-03', description: 'Monthly Salary', amount: 85000, category: 'Salary', type: 'income' },
  { id: id(), date: '2025-01-04', description: 'Electricity Bill', amount: 2400, category: 'Bills & Utilities', type: 'expense' },
  { id: id(), date: '2025-01-05', description: 'Grocery Store', amount: 3200, category: 'Food & Dining', type: 'expense' },
  { id: id(), date: '2025-01-07', description: 'Metro Card Recharge', amount: 500, category: 'Transportation', type: 'expense' },
  { id: id(), date: '2025-01-10', description: 'Netflix Subscription', amount: 649, category: 'Entertainment', type: 'expense' },
  { id: id(), date: '2025-01-12', description: 'Freelance Project Payment', amount: 18000, category: 'Freelance', type: 'income' },
  { id: id(), date: '2025-01-14', description: 'Zomato Order', amount: 480, category: 'Food & Dining', type: 'expense' },
  { id: id(), date: '2025-01-16', description: 'Gym Membership', amount: 1500, category: 'Health & Fitness', type: 'expense' },
  { id: id(), date: '2025-01-18', description: 'Amazon Shopping', amount: 4200, category: 'Shopping', type: 'expense' },
  { id: id(), date: '2025-01-20', description: 'Mutual Fund SIP', amount: 10000, category: 'Investment', type: 'expense' },
  { id: id(), date: '2025-01-22', description: 'Dinner with Friends', amount: 1800, category: 'Food & Dining', type: 'expense' },
  { id: id(), date: '2025-01-25', description: 'Internet Bill', amount: 999, category: 'Bills & Utilities', type: 'expense' },
  { id: id(), date: '2025-01-28', description: 'Uber Ride', amount: 320, category: 'Transportation', type: 'expense' },

  // February
  { id: id(), date: '2025-02-01', description: 'Monthly Salary', amount: 85000, category: 'Salary', type: 'income' },
  { id: id(), date: '2025-02-02', description: 'Water Bill', amount: 600, category: 'Bills & Utilities', type: 'expense' },
  { id: id(), date: '2025-02-05', description: 'Grocery Store', amount: 2900, category: 'Food & Dining', type: 'expense' },
  { id: id(), date: '2025-02-08', description: 'Book Purchase', amount: 850, category: 'Education', type: 'expense' },
  { id: id(), date: '2025-02-10', description: 'Movie Tickets', amount: 700, category: 'Entertainment', type: 'expense' },
  { id: id(), date: '2025-02-12', description: 'Freelance Design Work', amount: 22000, category: 'Freelance', type: 'income' },
  { id: id(), date: '2025-02-14', description: "Valentine's Dinner", amount: 3500, category: 'Food & Dining', type: 'expense' },
  { id: id(), date: '2025-02-16', description: 'Petrol', amount: 2000, category: 'Transportation', type: 'expense' },
  { id: id(), date: '2025-02-20', description: 'Mutual Fund SIP', amount: 10000, category: 'Investment', type: 'expense' },
  { id: id(), date: '2025-02-22', description: 'Clothing Shopping', amount: 5600, category: 'Shopping', type: 'expense' },
  { id: id(), date: '2025-02-25', description: 'Doctor Visit', amount: 800, category: 'Health & Fitness', type: 'expense' },
  { id: id(), date: '2025-02-27', description: 'Online Course', amount: 2999, category: 'Education', type: 'expense' },

  // March
  { id: id(), date: '2025-03-01', description: 'Monthly Salary', amount: 85000, category: 'Salary', type: 'income' },
  { id: id(), date: '2025-03-03', description: 'Electricity Bill', amount: 2100, category: 'Bills & Utilities', type: 'expense' },
  { id: id(), date: '2025-03-05', description: 'Grocery Store', amount: 3400, category: 'Food & Dining', type: 'expense' },
  { id: id(), date: '2025-03-07', description: 'Spotify Premium', amount: 119, category: 'Entertainment', type: 'expense' },
  { id: id(), date: '2025-03-10', description: 'Weekend Trip Goa', amount: 18000, category: 'Travel', type: 'expense' },
  { id: id(), date: '2025-03-12', description: 'Freelance Payment', amount: 15000, category: 'Freelance', type: 'income' },
  { id: id(), date: '2025-03-15', description: 'Gym Membership', amount: 1500, category: 'Health & Fitness', type: 'expense' },
  { id: id(), date: '2025-03-18', description: 'Cab Rides', amount: 1200, category: 'Transportation', type: 'expense' },
  { id: id(), date: '2025-03-20', description: 'Mutual Fund SIP', amount: 10000, category: 'Investment', type: 'expense' },
  { id: id(), date: '2025-03-22', description: 'Tech Gadget', amount: 12000, category: 'Shopping', type: 'expense' },
  { id: id(), date: '2025-03-25', description: 'Restaurant Lunch', amount: 950, category: 'Food & Dining', type: 'expense' },
  { id: id(), date: '2025-03-28', description: 'Internet Bill', amount: 999, category: 'Bills & Utilities', type: 'expense' },

  // April
  { id: id(), date: '2025-04-01', description: 'Monthly Salary', amount: 90000, category: 'Salary', type: 'income' },
  { id: id(), date: '2025-04-03', description: 'Electricity Bill', amount: 2600, category: 'Bills & Utilities', type: 'expense' },
  { id: id(), date: '2025-04-05', description: 'Grocery Store', amount: 3100, category: 'Food & Dining', type: 'expense' },
  { id: id(), date: '2025-04-08', description: 'Amazon Prime', amount: 1499, category: 'Entertainment', type: 'expense' },
  { id: id(), date: '2025-04-10', description: 'Freelance Payment', amount: 25000, category: 'Freelance', type: 'income' },
  { id: id(), date: '2025-04-12', description: 'Flight Ticket', amount: 9500, category: 'Travel', type: 'expense' },
  { id: id(), date: '2025-04-15', description: 'Mutual Fund SIP', amount: 10000, category: 'Investment', type: 'expense' },
  { id: id(), date: '2025-04-18', description: 'Pharmacy', amount: 650, category: 'Health & Fitness', type: 'expense' },
  { id: id(), date: '2025-04-20', description: 'Fuel', amount: 2500, category: 'Transportation', type: 'expense' },
  { id: id(), date: '2025-04-22', description: 'New Shoes', amount: 3800, category: 'Shopping', type: 'expense' },
  { id: id(), date: '2025-04-25', description: 'Dinner Out', amount: 1200, category: 'Food & Dining', type: 'expense' },
  { id: id(), date: '2025-04-28', description: 'Mobile Bill', amount: 799, category: 'Bills & Utilities', type: 'expense' },

  // May
  { id: id(), date: '2025-05-01', description: 'Monthly Salary', amount: 90000, category: 'Salary', type: 'income' },
  { id: id(), date: '2025-05-04', description: 'Electricity Bill', amount: 3200, category: 'Bills & Utilities', type: 'expense' },
  { id: id(), date: '2025-05-06', description: 'Grocery Store', amount: 2800, category: 'Food & Dining', type: 'expense' },
  { id: id(), date: '2025-05-08', description: 'Concert Tickets', amount: 4000, category: 'Entertainment', type: 'expense' },
  { id: id(), date: '2025-05-10', description: 'Freelance Dev Work', amount: 30000, category: 'Freelance', type: 'income' },
  { id: id(), date: '2025-05-12', description: 'Gym Membership', amount: 1500, category: 'Health & Fitness', type: 'expense' },
  { id: id(), date: '2025-05-14', description: 'Uber Rides', amount: 1800, category: 'Transportation', type: 'expense' },
  { id: id(), date: '2025-05-16', description: 'Mutual Fund SIP', amount: 10000, category: 'Investment', type: 'expense' },
  { id: id(), date: '2025-05-18', description: 'Online Shopping', amount: 6200, category: 'Shopping', type: 'expense' },
  { id: id(), date: '2025-05-20', description: 'Weekend Trip Manali', amount: 22000, category: 'Travel', type: 'expense' },
  { id: id(), date: '2025-05-24', description: 'Cafe visits', amount: 1400, category: 'Food & Dining', type: 'expense' },
  { id: id(), date: '2025-05-28', description: 'Internet Bill', amount: 999, category: 'Bills & Utilities', type: 'expense' },

  // June
  { id: id(), date: '2025-06-01', description: 'Monthly Salary', amount: 90000, category: 'Salary', type: 'income' },
  { id: id(), date: '2025-06-02', description: 'Electricity Bill', amount: 3800, category: 'Bills & Utilities', type: 'expense' },
  { id: id(), date: '2025-06-05', description: 'Grocery Store', amount: 3500, category: 'Food & Dining', type: 'expense' },
  { id: id(), date: '2025-06-08', description: 'Freelance Payment', amount: 20000, category: 'Freelance', type: 'income' },
  { id: id(), date: '2025-06-10', description: 'Netflix + Hotstar', amount: 1200, category: 'Entertainment', type: 'expense' },
  { id: id(), date: '2025-06-12', description: 'Gym Membership', amount: 1500, category: 'Health & Fitness', type: 'expense' },
  { id: id(), date: '2025-06-14', description: 'Fuel', amount: 2800, category: 'Transportation', type: 'expense' },
  { id: id(), date: '2025-06-16', description: 'Mutual Fund SIP', amount: 10000, category: 'Investment', type: 'expense' },
  { id: id(), date: '2025-06-18', description: 'Birthday Shopping', amount: 5000, category: 'Shopping', type: 'expense' },
  { id: id(), date: '2025-06-20', description: 'Medical Checkup', amount: 2500, category: 'Health & Fitness', type: 'expense' },
  { id: id(), date: '2025-06-22', description: 'Food Delivery', amount: 1800, category: 'Food & Dining', type: 'expense' },
  { id: id(), date: '2025-06-25', description: 'Internet Bill', amount: 999, category: 'Bills & Utilities', type: 'expense' },
  { id: id(), date: '2025-06-28', description: 'Books & Courses', amount: 3200, category: 'Education', type: 'expense' },
];

export const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
