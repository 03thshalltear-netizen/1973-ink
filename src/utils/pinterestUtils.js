export const getPinterestSearchUrl = (style, additionalKeywords = []) => {
  const baseUrls = {
    traditional: 'https://pinterest.com/search/pins/?q=',
    japanese: 'https://pinterest.com/search/pins/?q=',
    realism: 'https://pinterest.com/search/pins/?q=',
    geometric: 'https://pinterest.com/search/pins/?q=',
    watercolor: 'https://pinterest.com/search/pins/?q=',
    blackwork: 'https://pinterest.com/search/pins/?q=',
    lettering: 'https://pinterest.com/search/pins/?q=',
    minimalist: 'https://pinterest.com/search/pins/?q=',
    tribal: 'https://pinterest.com/search/pins/?q=',
    neoTraditional: 'https://pinterest.com/search/pins/?q=',
  };

  const keywordMap = {
    traditional: 'american traditional tattoo old school',
    japanese: 'japanese tattoo irezumi traditional',
    realism: 'realism tattoo black and grey',
    geometric: 'geometric tattoo mandala',
    watercolor: 'watercolor tattoo colorful',
    blackwork: 'blackwork tattoo bold black',
    lettering: 'lettering tattoo script',
    minimalist: 'minimalist tattoo small simple',
    tribal: 'tribal tattoo polynesian',
    neoTraditional: 'neo traditional tattoo',
  };

  const baseKeywords = keywordMap[style] || 'tattoo';
  const allKeywords = additionalKeywords.length > 0
    ? `${baseKeywords} ${additionalKeywords.join(' ')}`
    : baseKeywords;

  return `${baseUrls[style]}${encodeURIComponent(allKeywords)}`;
};

// Helper để tạo URL với nhiều từ khóa
export const searchPinterest = (style, size = '', placement = '', color = '') => {
  const keywords = [];
  
  if (size) keywords.push(size);
  if (placement) keywords.push(placement);
  if (color) keywords.push(color);
  
  return getPinterestSearchUrl(style, keywords);
};

// Ví dụ: searchPinterest('traditional', 'small', 'arm', 'color')
// → "https://pinterest.com/search/pins/?q=american%20traditional%20tattoo%20old%20school%20small%20arm%20color"