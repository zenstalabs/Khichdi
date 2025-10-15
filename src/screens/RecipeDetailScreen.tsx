import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { RouteProp } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../../App';

type RecipeDetailRouteProp = RouteProp<RootStackParamList, 'RecipeDetail'>;
type RecipeDetailNavigationProp = StackNavigationProp<RootStackParamList, 'RecipeDetail'>;

type Props = {
  route: RecipeDetailRouteProp;
  navigation: RecipeDetailNavigationProp;
};

const PRIMARY_COLOR = '#EECC60';

export default function RecipeDetailScreen({ route, navigation }: Props) {
  const { recipeId, recipeName } = route.params;
  const [servings, setServings] = useState(2);
  const [isFavorite, setIsFavorite] = useState(false);

  // Sample recipe data - in real app, this would come from API/database
  const recipe = {
    name: recipeName,
    emoji: '🍗',
    rating: 4.8,
    reviews: 234,
    time: '45 min',
    difficulty: 'Medium',
    author: 'Chef Rajesh',
    description: 'A delicious and creamy butter chicken recipe that will transport you to the streets of Delhi.',
    nutrition: {
      calories: 450,
      protein: 32,
      carbs: 28,
      fat: 22,
      fiber: 4,
    },
    ingredients: [
      { name: 'Chicken breast', amount: '500g' },
      { name: 'Butter', amount: '3 tbsp' },
      { name: 'Heavy cream', amount: '1 cup' },
      { name: 'Tomato puree', amount: '2 cups' },
      { name: 'Garam masala', amount: '2 tsp' },
      { name: 'Ginger-garlic paste', amount: '2 tbsp' },
      { name: 'Kasuri methi', amount: '1 tsp' },
      { name: 'Salt', amount: 'to taste' },
    ],
    instructions: [
      'Marinate chicken with yogurt, ginger-garlic paste, and spices for 2 hours',
      'Heat butter in a pan and cook the marinated chicken until golden brown',
      'Add tomato puree and cook for 10 minutes',
      'Add heavy cream, garam masala, and kasuri methi',
      'Simmer for 15 minutes until sauce thickens',
      'Garnish with cream and serve hot with naan or rice',
    ],
  };

  const handleAddToCart = () => {
    Alert.alert('Added to Shopping List', 'All ingredients have been added to your shopping list!');
  };

  const handleShareRecipe = () => {
    Alert.alert('Share Recipe', 'Share functionality will be implemented');
  };

  const adjustedCalories = Math.round((recipe.nutrition.calories / 2) * servings);

  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header Image */}
        <View style={styles.header}>
          <Text style={styles.headerEmoji}>{recipe.emoji}</Text>
          <TouchableOpacity
            style={styles.favoriteButton}
            onPress={() => setIsFavorite(!isFavorite)}
          >
            <Ionicons
              name={isFavorite ? 'heart' : 'heart-outline'}
              size={28}
              color={isFavorite ? '#FF6B6B' : '#fff'}
            />
          </TouchableOpacity>
        </View>

        <View style={styles.content}>
          {/* Recipe Info */}
          <Text style={styles.recipeName}>{recipe.name}</Text>
          <Text style={styles.author}>by {recipe.author}</Text>

          <View style={styles.ratingContainer}>
            <Ionicons name="star" size={18} color="#FFD700" />
            <Text style={styles.ratingText}>{recipe.rating}</Text>
            <Text style={styles.reviewText}>({recipe.reviews} reviews)</Text>
          </View>

          <View style={styles.statsContainer}>
            <View style={styles.statItem}>
              <Ionicons name="time-outline" size={20} color={PRIMARY_COLOR} />
              <Text style={styles.statText}>{recipe.time}</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Ionicons name="bar-chart-outline" size={20} color={PRIMARY_COLOR} />
              <Text style={styles.statText}>{recipe.difficulty}</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Ionicons name="flame-outline" size={20} color={PRIMARY_COLOR} />
              <Text style={styles.statText}>{adjustedCalories} cal</Text>
            </View>
          </View>

          <Text style={styles.description}>{recipe.description}</Text>

          {/* Nutrition Section */}
          <View style={styles.sectionContainer}>
            <View style={styles.sectionHeader}>
              <Ionicons name="nutrition-outline" size={24} color={PRIMARY_COLOR} />
              <Text style={styles.sectionTitle}>Nutrition Facts</Text>
            </View>
            <View style={styles.nutritionGrid}>
              <View style={styles.nutritionItem}>
                <Text style={styles.nutritionValue}>{Math.round((recipe.nutrition.protein / 2) * servings)}g</Text>
                <Text style={styles.nutritionLabel}>Protein</Text>
              </View>
              <View style={styles.nutritionItem}>
                <Text style={styles.nutritionValue}>{Math.round((recipe.nutrition.carbs / 2) * servings)}g</Text>
                <Text style={styles.nutritionLabel}>Carbs</Text>
              </View>
              <View style={styles.nutritionItem}>
                <Text style={styles.nutritionValue}>{Math.round((recipe.nutrition.fat / 2) * servings)}g</Text>
                <Text style={styles.nutritionLabel}>Fat</Text>
              </View>
              <View style={styles.nutritionItem}>
                <Text style={styles.nutritionValue}>{Math.round((recipe.nutrition.fiber / 2) * servings)}g</Text>
                <Text style={styles.nutritionLabel}>Fiber</Text>
              </View>
            </View>
            
            {/* AI Suggestion */}
            <View style={styles.aiSuggestion}>
              <Ionicons name="bulb-outline" size={20} color={PRIMARY_COLOR} />
              <Text style={styles.aiSuggestionText}>
                AI Tip: Substitute heavy cream with Greek yogurt to reduce calories by 30%
              </Text>
            </View>
          </View>

          {/* Servings Adjuster */}
          <View style={styles.servingsContainer}>
            <Text style={styles.servingsLabel}>Servings</Text>
            <View style={styles.servingsControls}>
              <TouchableOpacity
                style={styles.servingsButton}
                onPress={() => setServings(Math.max(1, servings - 1))}
              >
                <Ionicons name="remove" size={20} color={PRIMARY_COLOR} />
              </TouchableOpacity>
              <Text style={styles.servingsValue}>{servings}</Text>
              <TouchableOpacity
                style={styles.servingsButton}
                onPress={() => setServings(servings + 1)}
              >
                <Ionicons name="add" size={20} color={PRIMARY_COLOR} />
              </TouchableOpacity>
            </View>
          </View>

          {/* Ingredients */}
          <View style={styles.sectionContainer}>
            <View style={styles.sectionHeader}>
              <Ionicons name="list-outline" size={24} color={PRIMARY_COLOR} />
              <Text style={styles.sectionTitle}>Ingredients</Text>
            </View>
            {recipe.ingredients.map((ingredient, index) => (
              <View key={index} style={styles.ingredientItem}>
                <Ionicons name="checkmark-circle-outline" size={20} color={PRIMARY_COLOR} />
                <Text style={styles.ingredientText}>
                  {ingredient.amount} {ingredient.name}
                </Text>
              </View>
            ))}
            <TouchableOpacity style={styles.addToCartButton} onPress={handleAddToCart}>
              <Ionicons name="cart-outline" size={20} color="#fff" />
              <Text style={styles.addToCartText}>Add All to Shopping List</Text>
            </TouchableOpacity>
          </View>

          {/* Instructions */}
          <View style={styles.sectionContainer}>
            <View style={styles.sectionHeader}>
              <Ionicons name="book-outline" size={24} color={PRIMARY_COLOR} />
              <Text style={styles.sectionTitle}>Instructions</Text>
            </View>
            {recipe.instructions.map((instruction, index) => (
              <View key={index} style={styles.instructionItem}>
                <View style={styles.stepNumber}>
                  <Text style={styles.stepNumberText}>{index + 1}</Text>
                </View>
                <Text style={styles.instructionText}>{instruction}</Text>
              </View>
            ))}
          </View>

          {/* Share Button */}
          <TouchableOpacity style={styles.shareButton} onPress={handleShareRecipe}>
            <Ionicons name="share-social-outline" size={20} color={PRIMARY_COLOR} />
            <Text style={styles.shareButtonText}>Share Recipe</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    backgroundColor: '#f5f5f5',
    height: 200,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  headerEmoji: {
    fontSize: 100,
  },
  favoriteButton: {
    position: 'absolute',
    top: 10,
    right: 15,
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
    borderRadius: 20,
    padding: 8,
  },
  content: {
    padding: 20,
  },
  recipeName: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 5,
  },
  author: {
    fontSize: 14,
    color: '#666',
    marginBottom: 10,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },
  ratingText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginLeft: 5,
  },
  reviewText: {
    fontSize: 14,
    color: '#666',
    marginLeft: 5,
  },
  statsContainer: {
    flexDirection: 'row',
    backgroundColor: '#f8f8f8',
    borderRadius: 12,
    padding: 15,
    marginBottom: 15,
    justifyContent: 'space-around',
  },
  statItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    marginLeft: 8,
  },
  statDivider: {
    width: 1,
    backgroundColor: '#ddd',
  },
  description: {
    fontSize: 15,
    color: '#666',
    lineHeight: 22,
    marginBottom: 20,
  },
  sectionContainer: {
    marginBottom: 25,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginLeft: 10,
  },
  nutritionGrid: {
    flexDirection: 'row',
    backgroundColor: '#f8f8f8',
    borderRadius: 12,
    padding: 15,
    justifyContent: 'space-around',
    marginBottom: 10,
  },
  nutritionItem: {
    alignItems: 'center',
  },
  nutritionValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: PRIMARY_COLOR,
    marginBottom: 5,
  },
  nutritionLabel: {
    fontSize: 12,
    color: '#666',
  },
  aiSuggestion: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff9e6',
    padding: 12,
    borderRadius: 10,
    borderLeftWidth: 3,
    borderLeftColor: PRIMARY_COLOR,
  },
  aiSuggestionText: {
    flex: 1,
    fontSize: 13,
    color: '#666',
    marginLeft: 10,
  },
  servingsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#f8f8f8',
    padding: 15,
    borderRadius: 12,
    marginBottom: 20,
  },
  servingsLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  servingsControls: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  servingsButton: {
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 8,
    borderWidth: 1,
    borderColor: PRIMARY_COLOR,
  },
  servingsValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginHorizontal: 20,
    minWidth: 30,
    textAlign: 'center',
  },
  ingredientItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
  },
  ingredientText: {
    fontSize: 15,
    color: '#333',
    marginLeft: 12,
  },
  addToCartButton: {
    flexDirection: 'row',
    backgroundColor: PRIMARY_COLOR,
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 15,
  },
  addToCartText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
    marginLeft: 10,
  },
  instructionItem: {
    flexDirection: 'row',
    marginBottom: 15,
  },
  stepNumber: {
    backgroundColor: PRIMARY_COLOR,
    width: 28,
    height: 28,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  stepNumberText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 14,
  },
  instructionText: {
    flex: 1,
    fontSize: 15,
    color: '#333',
    lineHeight: 22,
  },
  shareButton: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: PRIMARY_COLOR,
    marginBottom: 20,
  },
  shareButtonText: {
    color: PRIMARY_COLOR,
    fontSize: 16,
    fontWeight: 'bold',
    marginLeft: 10,
  },
});

