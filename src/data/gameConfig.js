// Game Configuration and Category Definitions

export const CATEGORIES = {
  memory: {
    id: 'memory',
    name: '记忆',
    icon: '🧠',
    color: '#6366f1',
    gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
  },
  math: {
    id: 'math',
    name: '数学',
    icon: '🔢',
    color: '#f59e0b',
    gradient: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)'
  },
  intuition: {
    id: 'intuition',
    name: '直觉',
    icon: '💡',
    color: '#10b981',
    gradient: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)'
  },
  attention: {
    id: 'attention',
    name: '注意力',
    icon: '👁️',
    color: '#ef4444',
    gradient: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)'
  },
  flexibility: {
    id: 'flexibility',
    name: '灵活性',
    icon: '🔄',
    color: '#8b5cf6',
    gradient: 'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)'
  }
};

export const GAMES = [
  // Memory Category
  {
    id: 'memory-matching',
    categoryId: 'memory',
    name: '记忆配对',
    description: '翻开卡片，找到所有配对',
    icon: '🃏',
    scene: 'MemoryMatchingScene'
  },
  {
    id: 'sequence-memory',
    categoryId: 'memory',
    name: '序列记忆',
    description: '记住并重复序列',
    icon: '🔢',
    scene: 'SequenceMemoryScene'
  },
  
  // Math Category
  {
    id: 'quick-math',
    categoryId: 'math',
    name: '快速算术',
    description: '在限时内完成数学题',
    icon: '➕',
    scene: 'QuickMathScene'
  },
  {
    id: 'number-bonds',
    categoryId: 'math',
    name: '数字配对',
    description: '找到加起来等于目标的数字',
    icon: '🎯',
    scene: 'NumberBondsScene'
  },
  
  // Attention Category
  {
    id: 'color-match',
    categoryId: 'attention',
    name: '颜色匹配',
    description: '判断文字与颜色是否一致',
    icon: '🎨',
    scene: 'ColorMatchScene'
  },
  {
    id: 'focus-track',
    categoryId: 'attention',
    name: '专注追踪',
    description: '跟踪移动的物体',
    icon: '👀',
    scene: 'FocusTrackScene'
  },
  
  // Intuition Category
  {
    id: 'pattern-recognition',
    categoryId: 'intuition',
    name: '模式识别',
    description: '找出序列中的规律',
    icon: '🔍',
    scene: 'PatternRecognitionScene'
  },
  
  // Flexibility Category
  {
    id: 'task-switch',
    categoryId: 'flexibility',
    name: '任务切换',
    description: '在不同规则间快速切换',
    icon: '↔️',
    scene: 'TaskSwitchScene'
  },
  {
    id: 'rule-reversal',
    categoryId: 'flexibility',
    name: '规则反转',
    description: '适应突然改变的规则',
    icon: '🔀',
    scene: 'RuleReversalScene'
  }
];

export function getGamesByCategory(categoryId) {
  return GAMES.filter(game => game.categoryId === categoryId);
}

export function getGameById(gameId) {
  return GAMES.find(game => game.id === gameId);
}

export function getCategoryById(categoryId) {
  return CATEGORIES[categoryId];
}

