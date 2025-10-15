import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../../App';

type CreateRecipeNavigationProp = StackNavigationProp<RootStackParamList, 'CreateRecipe'>;

type Props = {
  navigation: CreateRecipeNavigationProp;
};

const PRIMARY_COLOR = '#EECC60';

export default function CreateRecipeScreen({ navigation }: Props) {
  const [recipeName, setRecipeName] = useState('');
  const [description, setDescription] = useState('');
  const [cookTime, setCookTime] = useState('');
  const [servings, setServings] = useState('');
  const [difficulty, setDifficulty] = useState('Medium');
  const [category, setCategory] = useState('');
  const [ingredients, setIngredients] = useState<string[]>(['']);
  const [instructions, setInstructions] = useState<string[]>(['']);
  const [isPremium, setIsPremium] = useState(false);

  const difficulties = ['Easy', 'Medium', 'Hard'];
  const categories = ['Indian', 'Asian', 'Italian', 'Mexican', 'Dessert', 'Vegan', 'Keto'];

  const addIngredient = () => {
    setIngredients([...ingredients, '']);
  };

  const updateIngredient = (index: number, value: string) => {
    const newIngredients = [...ingredients];
    newIngredients[index] = value;
    setIngredients(newIngredients);
  };

  const removeIngredient = (index: number) => {
    setIngredients(ingredients.filter((_, i) => i !== index));
  };

  const addInstruction = () => {
    setInstructions([...instructions, '']);
  };

  const updateInstruction = (index: number, value: string) => {
    const newInstructions = [...instructions];
    newInstructions[index] = value;
    setInstructions(newInstructions);
  };

  const removeInstruction = (index: number) => {
    setInstructions(instructions.filter((_, i) => i !== index));
  };

  const handlePublish = () => {
    if (!recipeName || !description || !cookTime) {
      Alert.alert('Error', 'Please fill in all required fields');
      return;
    }

    const filledIngredients = ingredients.filter(i => i.trim() !== '');
    const filledInstructions = instructions.filter(i => i.trim() !== '');

    if (filledIngredients.length === 0 || filledInstructions.length === 0) {
      Alert.alert('Error', 'Please add at least one ingredient and instruction');
      return;
    }

    Alert.alert(
      'Recipe Published!',
      `Your recipe "${recipeName}" has been published${isPremium ? ' as a premium recipe' : ''}.`,
      [{ text: 'OK', onPress: () => navigation.goBack() }]
    );
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.content}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Create New Recipe</Text>
          <Text style={styles.headerSubtitle}>Share your culinary creation with the world</Text>
        </View>

        {/* Basic Info */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Basic Information</Text>
          
          <View style={styles.inputContainer}>
            <Ionicons name="restaurant-outline" size={20} color="#666" />
            <TextInput
              style={styles.input}
              placeholder="Recipe Name *"
              placeholderTextColor="#999"
              value={recipeName}
              onChangeText={setRecipeName}
            />
          </View>

          <View style={styles.textAreaContainer}>
            <Ionicons name="document-text-outline" size={20} color="#666" style={styles.textAreaIcon} />
            <TextInput
              style={styles.textArea}
              placeholder="Description *"
              placeholderTextColor="#999"
              value={description}
              onChangeText={setDescription}
              multiline
              numberOfLines={3}
            />
          </View>

          <View style={styles.row}>
            <View style={[styles.inputContainer, { flex: 1, marginRight: 10 }]}>
              <Ionicons name="time-outline" size={20} color="#666" />
              <TextInput
                style={styles.input}
                placeholder="Cook Time *"
                placeholderTextColor="#999"
                value={cookTime}
                onChangeText={setCookTime}
              />
            </View>
            <View style={[styles.inputContainer, { flex: 1 }]}>
              <Ionicons name="people-outline" size={20} color="#666" />
              <TextInput
                style={styles.input}
                placeholder="Servings"
                placeholderTextColor="#999"
                value={servings}
                onChangeText={setServings}
                keyboardType="number-pad"
              />
            </View>
          </View>
        </View>

        {/* Category & Difficulty */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Category & Difficulty</Text>
          
          <Text style={styles.label}>Difficulty Level</Text>
          <View style={styles.chipContainer}>
            {difficulties.map((diff) => (
              <TouchableOpacity
                key={diff}
                style={[
                  styles.chip,
                  difficulty === diff && styles.chipSelected,
                ]}
                onPress={() => setDifficulty(diff)}
              >
                <Text
                  style={[
                    styles.chipText,
                    difficulty === diff && styles.chipTextSelected,
                  ]}
                >
                  {diff}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          <Text style={styles.label}>Category</Text>
          <View style={styles.chipContainer}>
            {categories.map((cat) => (
              <TouchableOpacity
                key={cat}
                style={[
                  styles.chip,
                  category === cat && styles.chipSelected,
                ]}
                onPress={() => setCategory(cat)}
              >
                <Text
                  style={[
                    styles.chipText,
                    category === cat && styles.chipTextSelected,
                  ]}
                >
                  {cat}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Ingredients */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Ingredients</Text>
          {ingredients.map((ingredient, index) => (
            <View key={index} style={styles.listItemContainer}>
              <TextInput
                style={styles.listInput}
                placeholder={`Ingredient ${index + 1}`}
                placeholderTextColor="#999"
                value={ingredient}
                onChangeText={(value) => updateIngredient(index, value)}
              />
              {ingredients.length > 1 && (
                <TouchableOpacity onPress={() => removeIngredient(index)}>
                  <Ionicons name="close-circle" size={24} color="#FF6B6B" />
                </TouchableOpacity>
              )}
            </View>
          ))}
          <TouchableOpacity style={styles.addButton} onPress={addIngredient}>
            <Ionicons name="add-circle-outline" size={24} color={PRIMARY_COLOR} />
            <Text style={styles.addButtonText}>Add Ingredient</Text>
          </TouchableOpacity>
        </View>

        {/* Instructions */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Instructions</Text>
          {instructions.map((instruction, index) => (
            <View key={index} style={styles.listItemContainer}>
              <View style={styles.stepNumber}>
                <Text style={styles.stepNumberText}>{index + 1}</Text>
              </View>
              <TextInput
                style={[styles.listInput, { flex: 1 }]}
                placeholder={`Step ${index + 1}`}
                placeholderTextColor="#999"
                value={instruction}
                onChangeText={(value) => updateInstruction(index, value)}
                multiline
              />
              {instructions.length > 1 && (
                <TouchableOpacity onPress={() => removeInstruction(index)}>
                  <Ionicons name="close-circle" size={24} color="#FF6B6B" />
                </TouchableOpacity>
              )}
            </View>
          ))}
          <TouchableOpacity style={styles.addButton} onPress={addInstruction}>
            <Ionicons name="add-circle-outline" size={24} color={PRIMARY_COLOR} />
            <Text style={styles.addButtonText}>Add Step</Text>
          </TouchableOpacity>
        </View>

        {/* Monetization */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Monetization</Text>
          <TouchableOpacity
            style={styles.premiumToggle}
            onPress={() => setIsPremium(!isPremium)}
          >
            <View style={styles.premiumToggleLeft}>
              <Ionicons name="star-outline" size={24} color={PRIMARY_COLOR} />
              <View style={styles.premiumToggleText}>
                <Text style={styles.premiumToggleTitle}>Make this a Premium Recipe</Text>
                <Text style={styles.premiumToggleSubtitle}>
                  Earn from subscribers who access this recipe
                </Text>
              </View>
            </View>
            <View style={[styles.toggle, isPremium && styles.toggleActive]}>
              <View style={[styles.toggleThumb, isPremium && styles.toggleThumbActive]} />
            </View>
          </TouchableOpacity>
        </View>

        {/* Publish Button */}
        <TouchableOpacity style={styles.publishButton} onPress={handlePublish}>
          <Ionicons name="cloud-upload-outline" size={24} color="#fff" />
          <Text style={styles.publishButtonText}>Publish Recipe</Text>
        </TouchableOpacity>

        <View style={styles.spacing} />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f8f8',
  },
  content: {
    padding: 20,
  },
  header: {
    marginBottom: 25,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 5,
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#666',
  },
  section: {
    marginBottom: 25,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 10,
    paddingHorizontal: 15,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  input: {
    flex: 1,
    height: 50,
    fontSize: 16,
    color: '#333',
    marginLeft: 12,
  },
  textAreaContainer: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 15,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  textAreaIcon: {
    marginTop: 2,
  },
  textArea: {
    flex: 1,
    fontSize: 16,
    color: '#333',
    marginLeft: 12,
    minHeight: 80,
    textAlignVertical: 'top',
  },
  row: {
    flexDirection: 'row',
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#666',
    marginBottom: 10,
  },
  chipContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 15,
  },
  chip: {
    backgroundColor: '#fff',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 20,
    marginRight: 10,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  chipSelected: {
    backgroundColor: PRIMARY_COLOR,
    borderColor: PRIMARY_COLOR,
  },
  chipText: {
    fontSize: 14,
    color: '#666',
    fontWeight: '600',
  },
  chipTextSelected: {
    color: '#fff',
  },
  listItemContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 10,
    paddingHorizontal: 15,
    paddingVertical: 12,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  listInput: {
    flex: 1,
    fontSize: 16,
    color: '#333',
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
  addButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 15,
    borderWidth: 2,
    borderColor: PRIMARY_COLOR,
    borderStyle: 'dashed',
  },
  addButtonText: {
    fontSize: 16,
    color: PRIMARY_COLOR,
    fontWeight: '600',
    marginLeft: 8,
  },
  premiumToggle: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 15,
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  premiumToggleLeft: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  premiumToggleText: {
    flex: 1,
    marginLeft: 12,
  },
  premiumToggleTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  premiumToggleSubtitle: {
    fontSize: 12,
    color: '#666',
    marginTop: 2,
  },
  toggle: {
    width: 50,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#ddd',
    padding: 3,
  },
  toggleActive: {
    backgroundColor: PRIMARY_COLOR,
  },
  toggleThumb: {
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: '#fff',
  },
  toggleThumbActive: {
    transform: [{ translateX: 22 }],
  },
  publishButton: {
    flexDirection: 'row',
    backgroundColor: PRIMARY_COLOR,
    borderRadius: 12,
    padding: 18,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 10,
  },
  publishButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
    marginLeft: 10,
  },
  spacing: {
    height: 30,
  },
});

