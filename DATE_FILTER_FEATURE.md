# Date Range Filter Feature

## Overview

The History section now includes a powerful date range filter that allows users to search transactions by date and view monthly totals.

## Features Added

### 1. Date Range Search
- **From Date**: Filter transactions starting from a specific date
- **To Date**: Filter transactions up to a specific date
- **Flexible Filtering**: Use either one or both dates
- **Clear Filters**: Easy button to reset date range

### 2. Summary Cards

When transactions are filtered, three summary cards display:

#### Total Income (Green Card)
- Shows sum of all income transactions in the date range
- Green color scheme with TrendingUp icon
- Formatted in Rupees (₹)

#### Total Expenses (Red Card)
- Shows sum of all expense transactions in the date range
- Red color scheme with TrendingDown icon
- Formatted in Rupees (₹)

#### Net Balance (Blue/Orange Card)
- Calculates: Total Income - Total Expenses
- Blue when positive, Orange when negative
- Dollar icon for balance indication

### 3. Results Counter
- Shows "Showing X of Y transactions"
- Only appears when filters are active
- Helps users understand filtered results

## How to Use

### Basic Search
1. Go to the **History** tab
2. Find the "Search by Date Range" section
3. Select a **From Date** and/or **To Date**
4. Results automatically update
5. Summary cards show totals for filtered period

### Use Cases

#### View Last Month's Transactions
```
From Date: 2024-12-01
To Date: 2024-12-31
```

#### View Transactions After Specific Date
```
From Date: 2024-11-15
To Date: (leave empty)
```

#### View Transactions Before Specific Date
```
From Date: (leave empty)
To Date: 2024-12-31
```

#### View Current Month
```
From Date: 2025-01-01
To Date: 2025-01-31
```

### Clear Filters
Click the **"Clear Filters"** button to:
- Reset both date inputs
- Show all transactions again
- Update summary cards to full totals

## UI Components

### Date Range Filter Section
- Light gray background (bg-gray-50)
- Rounded corners for modern look
- Search icon for visual clarity
- Responsive grid layout (1 column mobile, 2 columns desktop)

### Summary Cards Layout
- Grid: 1 column mobile, 3 columns desktop
- Color-coded for quick identification:
  - **Green**: Income (positive)
  - **Red**: Expenses (negative)
  - **Blue**: Positive balance
  - **Orange**: Negative balance

### Transaction Display
- Filtered list shows below summary
- Empty state when no results
- Maintains all original transaction card features

## Technical Details

### State Management
```javascript
const [startDate, setStartDate] = useState('');
const [endDate, setEndDate] = useState('');
```

### Filtering Logic
- Uses `useMemo` for performance optimization
- Filters by comparing transaction dates
- Handles partial date ranges (only start or only end)

### Summary Calculation
```javascript
const summary = useMemo(() => {
  const income = filteredTransactions
    .filter(t => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0);
  
  const expenses = filteredTransactions
    .filter(t => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0);
  
  const balance = income - expenses;

  return { income, expenses, balance };
}, [filteredTransactions]);
```

## Responsive Design

### Mobile View
- Date inputs stack vertically
- Summary cards stack in single column
- Full-width components
- Touch-friendly date pickers

### Desktop View
- Date inputs side by side
- Summary cards in 3-column grid
- Optimized spacing and layout
- Hover effects on interactive elements

## Benefits

1. **Financial Analysis**: Easily analyze spending patterns over time
2. **Monthly Reports**: View income and expenses for specific months
3. **Budget Tracking**: Compare spending across different periods
4. **Tax Preparation**: Filter transactions for tax year
5. **Quick Insights**: Immediate visual feedback with summary cards

## Examples

### Scenario 1: Monthly Review
**Goal**: Review January 2024 transactions
```
From: 2024-01-01
To: 2024-01-31
```
**Result**: See all January transactions with monthly totals

### Scenario 2: Quarterly Analysis
**Goal**: View Q1 2024 data
```
From: 2024-01-01
To: 2024-03-31
```
**Result**: Three months of data with combined totals

### Scenario 3: Year-to-Date
**Goal**: Check spending so far this year
```
From: 2024-01-01
To: (today's date)
```
**Result**: All 2024 transactions with YTD totals

## Performance

- **Optimized Rendering**: Uses `useMemo` to prevent unnecessary recalculations
- **Fast Filtering**: Client-side filtering for instant results
- **Efficient Updates**: Only recalculates when dates or transactions change

## Future Enhancements

Potential additions:
- [ ] Quick preset buttons (This Month, Last Month, This Year)
- [ ] Export filtered data to CSV
- [ ] Print-friendly report view
- [ ] Category breakdown in date range
- [ ] Comparison with previous period
- [ ] Graph/chart visualization
- [ ] Save custom date ranges

## Browser Support

Works on all modern browsers:
- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

Native date picker appearance varies by browser and OS.

## Accessibility

- Label elements for screen readers
- Keyboard navigation support
- Clear visual focus indicators
- Semantic HTML structure
- ARIA labels where needed

---

**Status**: ✅ Implemented and Ready to Use
**Version**: 1.0.0
**Last Updated**: 2025-10-04
