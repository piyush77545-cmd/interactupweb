export const THEMES = [
  {
    id: 'light',
    label: 'Light',
    note: 'Warm parchment',
    metaColor: '#F5F2EC',
    icon: 'Sun',
    swatches: ['#F5F2EC', '#B9A47D', '#292A28'],
  },
  {
    id: 'dark',
    label: 'Dark',
    note: 'Graphite obsidian',
    metaColor: '#242522',
    icon: 'Moon',
    swatches: ['#242522', '#C7B18B', '#F5F2EC'],
  },
  {
    id: 'monsoon',
    label: 'Monsoon',
    note: 'Rain & storm glass',
    metaColor: '#CFD7D6',
    icon: 'CloudRain',
    swatches: ['#CFD7D6', '#6A7B73', '#1F2625'],
  },
  {
    id: 'winter',
    label: 'Winter',
    note: 'Snow & frosted glass',
    metaColor: '#DFE5EC',
    icon: 'Snowflake',
    swatches: ['#DFE5EC', '#8A99A3', '#21262B'],
  },
]

export const VALID_THEME_IDS = new Set(THEMES.map((t) => t.id))

export const RAIN_INTENSITIES = [
  { id: 'gentle', label: 'Mist', factor: 0.55 },
  { id: 'steady', label: 'Steady', factor: 1 },
  { id: 'heavy', label: 'Heavy', factor: 1.5 },
]
