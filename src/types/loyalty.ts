export interface User {
  id: string
  email: string
  fullName: string
  memberSince: string
  tier: UserTier
  pointsBalance: number
  totalPointsEarned: number
}

export interface UserTier {
  id: string
  name: 'Bronze' | 'Silver' | 'Gold' | 'Platinum'
  color: string
  minPoints: number
  benefits: string[]
}

export interface LoyaltyTransaction {
  id: string
  userId: string
  type: 'earn' | 'redeem' | 'expire'
  points: number
  description: string
  createdAt: string
  orderId?: string
}

export interface Reward {
  id: string
  name: string
  description: string
  pointsCost: number
  category: string
  imageUrl?: string
  isAvailable: boolean
  expiresAt?: string
}

export interface UserReward {
  id: string
  rewardId: string
  userId: string
  claimedAt: string
  redeemedAt?: string
  expiresAt?: string
  status: 'claimed' | 'redeemed' | 'expired'
}

export interface DashboardStats {
  pointsBalance: number
  totalPointsEarned: number
  currentTier: UserTier
  nextTier?: UserTier
  pointsToNextTier?: number
  availableRewards: number
  transactionsThisMonth: number
  pointsEarnedThisMonth: number
  pointsRedeemedThisMonth: number
}