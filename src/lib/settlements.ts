import { SplitExpense, Settlement, Profile } from '@/types';

export interface BalanceSummary {
  userId: string;
  userName: string;
  userEmoji: string;
  totalPaid: number;
  totalOwed: number;
  netBalance: number;
}

export interface SettlementSuggestion {
  fromUserId: string;
  fromUserName: string;
  toUserId: string;
  toUserName: string;
  amount: number;
}

// Calculate balance between two users based on split expenses
export const calculateBalance = (
  splitExpenses: SplitExpense[],
  settlements: Settlement[],
  user1Id: string,
  user2Id: string
): number => {
  let balance = 0;

  // Calculate from split expenses
  splitExpenses.forEach((expense) => {
    if (!expense.settled && expense.split_details) {
      const user1Detail = expense.split_details.find((d) => d.user_id === user1Id);
      const user2Detail = expense.split_details.find((d) => d.user_id === user2Id);

      if (user1Detail && user2Detail) {
        // If user1 paid
        if (expense.paid_by_user_id === user1Id) {
          balance += user2Detail.amount; // user2 owes user1
        }
        // If user2 paid
        else if (expense.paid_by_user_id === user2Id) {
          balance -= user1Detail.amount; // user1 owes user2
        }
      }
    }
  });

  // Adjust for settlements
  settlements.forEach((settlement) => {
    if (settlement.from_user_id === user1Id && settlement.to_user_id === user2Id) {
      balance -= settlement.amount; // user1 paid user2
    } else if (settlement.from_user_id === user2Id && settlement.to_user_id === user1Id) {
      balance += settlement.amount; // user2 paid user1
    }
  });

  return balance;
};

// Get simplified summary for a household
export const getHouseholdBalances = (
  splitExpenses: SplitExpense[],
  settlements: Settlement[],
  members: Profile[]
): BalanceSummary[] => {
  const summaries: BalanceSummary[] = members.map((member) => ({
    userId: member.id,
    userName: member.name,
    userEmoji: member.avatar_emoji,
    totalPaid: 0,
    totalOwed: 0,
    netBalance: 0,
  }));

  // Calculate total paid by each user
  splitExpenses.forEach((expense) => {
    if (!expense.settled) {
      const payer = summaries.find((s) => s.userId === expense.paid_by_user_id);
      if (payer) {
        payer.totalPaid += expense.total_amount;
      }

      // Calculate how much each person owes
      expense.split_details?.forEach((detail) => {
        const member = summaries.find((s) => s.userId === detail.user_id);
        if (member) {
          member.totalOwed += detail.amount;
        }
      });
    }
  });

  // Calculate net balance for each member
  summaries.forEach((summary) => {
    summary.netBalance = summary.totalPaid - summary.totalOwed;
  });

  // Adjust for settlements
  settlements.forEach((settlement) => {
    const from = summaries.find((s) => s.userId === settlement.from_user_id);
    const to = summaries.find((s) => s.userId === settlement.to_user_id);

    if (from && to) {
      from.netBalance += settlement.amount;
      to.netBalance -= settlement.amount;
    }
  });

  return summaries;
};

// Get settlement suggestions to simplify debts
export const getSettlementSuggestions = (
  balances: BalanceSummary[]
): SettlementSuggestion[] => {
  const suggestions: SettlementSuggestion[] = [];

  // Separate into debtors (negative balance) and creditors (positive balance)
  const debtors = balances
    .filter((b) => b.netBalance < 0)
    .map((b) => ({ ...b, amount: Math.abs(b.netBalance) }))
    .sort((a, b) => b.amount - a.amount);

  const creditors = balances
    .filter((b) => b.netBalance > 0)
    .map((b) => ({ ...b, amount: b.netBalance }))
    .sort((a, b) => b.amount - a.amount);

  // Match debtors with creditors
  let i = 0;
  let j = 0;

  while (i < debtors.length && j < creditors.length) {
    const debtor = debtors[i];
    const creditor = creditors[j];
    const amount = Math.min(debtor.amount, creditor.amount);

    if (amount > 0.01) {
      suggestions.push({
        fromUserId: debtor.userId,
        fromUserName: debtor.userName,
        toUserId: creditor.userId,
        toUserName: creditor.userName,
        amount: Math.round(amount * 100) / 100,
      });
    }

    debtor.amount -= amount;
    creditor.amount -= amount;

    if (debtor.amount < 0.01) i++;
    if (creditor.amount < 0.01) j++;
  }

  return suggestions;
};

// Get who owes whom for display
export const getOwingText = (
  currentUserId: string,
  otherUserId: string,
  otherUserName: string,
  balance: number
): { text: string; isOwing: boolean; amount: number } => {
  if (Math.abs(balance) < 0.01) {
    return { text: 'All settled up!', isOwing: false, amount: 0 };
  }

  if (balance > 0) {
    return {
      text: `${otherUserName} owes you`,
      isOwing: false,
      amount: balance,
    };
  }

  return {
    text: `You owe ${otherUserName}`,
    isOwing: true,
    amount: Math.abs(balance),
  };
};
