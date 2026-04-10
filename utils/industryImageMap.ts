export const getIndustryImageThemes = (idea: string): string[] => {
    const lowerIdea = idea.toLowerCase();

    if (lowerIdea.includes('restaurant') || lowerIdea.includes('food') || lowerIdea.includes('cafe') || lowerIdea.includes('dining')) {
        return ['luxury restaurant interior', 'gourmet plated food', 'fine dining table setup', 'chef preparing meal', 'romantic candlelight dinner'];
    }
    if (lowerIdea.includes('fitness') || lowerIdea.includes('gym') || lowerIdea.includes('workout') || lowerIdea.includes('trainer')) {
        return ['gym environment', 'workout sessions', 'trainer action shots', 'active lifestyle', 'fitness equipment'];
    }
    if (lowerIdea.includes('portfolio') || lowerIdea.includes('agency') || lowerIdea.includes('studio') || lowerIdea.includes('designer')) {
        return ['professional workspace', 'creative studio', 'design team', 'modern office', 'laptop typing hands'];
    }
    if (lowerIdea.includes('ecommerce') || lowerIdea.includes('shop') || lowerIdea.includes('store') || lowerIdea.includes('retail')) {
        return ['luxury retail', 'product showcase', 'high-end shopping', 'fashion boutique', 'shopping bags'];
    }
    if (lowerIdea.includes('travel') || lowerIdea.includes('blog') || lowerIdea.includes('tour')) {
        return ['scenic landscape', 'mountain adventure', 'luxury resort', 'travelers relaxing', 'exotic beach'];
    }

    // Default tech/startup
    return ['abstract tech', 'modern dashboard', 'business meeting', 'data visualization', 'startup office'];
};
