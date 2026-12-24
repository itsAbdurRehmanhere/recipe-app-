import { useEffect, useState } from 'react';
import { Alert, FlatList, ScrollView, Text, TouchableOpacity, View } from 'react-native'
import { favoritesStyles } from "../../../assets/styles/favorites.styles";
import { Ionicons } from "@expo/vector-icons"
import { COLORS } from '../../../constants/colors';
import { useClerk, useUser } from "@clerk/expo"
import RecipeCard from "../../../components/RecipeCard"
import NoFavoritesFound from "../../../components/NoFavoritesFound";
import LoadingSpinner from "../../../components/LoadingSpinner"
import { API_URL } from '../../../constants/api';
 



const FavouritesScreen = () => {

  const { signOut } = useClerk();
  const { user } = useUser();
  const [ favouriteRecipes, setFavouriteRecipes] = useState([])
  const [ loading, setLoading ] = useState(true)

  useEffect(() => {
    const loadFavourite = async() =>{
      try{
        const response = await fetch(`${API_URL}/favorites/${user.id}`)
        if(!response.ok) throw new Error("Failed to fetch favourites")
        const favourites = await response.json();
      const transformFavourites = favourites.map(favourite => ({
        ...favourite,
        id: favourite.recipeId
      }))
      setFavouriteRecipes(transformFavourites)
      }catch(error){
        // Alert.alert("Error", "Failed to load favourites")
      }finally{
        setLoading(false)
      }
    }

    loadFavourite()
  },[user.id])

  const handleSignOut = () => {
    Alert.alert("Logout","Are you sure you want to logout",[
      {"text":"Cancel", style:"cancel"},
      {"text":"Logout", style:"destructive", onPress: signOut}
    ])
  } 

  if(loading) return <LoadingSpinner message='Loading favorites...'/>

  return (
    <View style={favoritesStyles.container}>
        <ScrollView showsVerticalScrollIndicator={false}>
          <View style={favoritesStyles.header}>
            <Text style={favoritesStyles.title}>Favorites</Text>
          <TouchableOpacity style={favoritesStyles.logoutButton} onPress={handleSignOut}> 
            <Ionicons name='log-out-outline' size={12} color={COLORS.text}/>  
          </TouchableOpacity>
          </View>
          <View style={favoritesStyles.recipesSection}>
            <FlatList 
            data={favouriteRecipes}
            renderItem={({item}) => <RecipeCard recipe={item}/>}
            keyExtractor={(item) => item.id.toString()}
            numColumns={2}
            columnWrapperStyle={favoritesStyles.row}
            contentContainerStyle={favoritesStyles.recipesGrid}
            scrollEnabled={false}
            ListEmptyComponent={<NoFavoritesFound />}
            />
          </View>

        </ScrollView>
    </View>
  )
}

export default FavouritesScreen
