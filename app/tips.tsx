// tips.tsx
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

const Tips = () => {
  return (
    <View style={styles.container}>
      <Text>
    Environmental Conservation – Protect forests, water, and wildlife; it keeps air clean, reduces climate change, and secures resources for future generations.
Eco Daily Habits – Carry a reusable bottle/bag, switch off unused lights, choose public transport or walking.
DIY Natural Skincare – Use honey for moisturizing, aloe for soothing skin, oats for gentle exfoliation.
DIY Natural Remedies – Ginger tea for colds, turmeric for inflammation, peppermint for digestion.
Recycling Tips – Separate paper, glass, plastics; reuse jars; donate old clothes instead of throwing away.
Herb Growing – Start with easy herbs (mint, basil, rosemary); grow in pots with sunlight and regular watering.
Eco-friendly Recipes – Cook plant-based meals, use local seasonal produce, reduce food waste by planning portions.
Composting Tips – Collect fruit & veggie scraps, avoid meat/dairy, mix with dry leaves for rich garden soil.
Eco Cleaning Recipes – Vinegar + water for glass, baking soda for scrubbing, lemon for fresh scent.
</Text>
    </View>
  );
};

export default Tips;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
  },
});