import { Background } from "@react-navigation/elements";
import { Link } from "expo-router";
import { useEffect, useState } from "react";
import { Image,ScrollView, Text, View, StyleSheet } from "react-native";

interface Pokemon{
  name:string;
  image:string;
  imageback:string;
  types:Pokemontype[];
}
interface Pokemontype{
  type:{
    name:string;
    url:string;
  }
}

const colortype: Record<string, string> = {
  normal: "#A8A77A",
  fire: "#EE8130",
  water: "#6390F0",
  electric: "#F7D02C",
  grass: "#7AC74C",
  ice: "#96D9D6",
  fighting: "#C22E28",
  poison: "#A33EA1",
  ground: "#E2BF65",
  flying: "#A98FF3",
  psychic: "#F95587",
  bug: "#A6B91A",
  rock: "#B6A136",
  ghost: "#735797",
  dragon: "#6F35FC",
  dark: "#705746",
  steel: "#B7B7CE",
  fairy: "#D685AD",
};
export default function Index() {

  const[pokemon,setpokemon] = useState<Pokemon[]>([]);

  console.log(JSON.stringify(pokemon[0],null,2))

  useEffect(()=>{
   fetchPokemon()
  },[])

  async function fetchPokemon() {
    try{
      const response = await fetch("https://pokeapi.co/api/v2/pokemon/?limit=50");

      const data = await response.json();
      const details = await Promise.all(
        data.results.map(async(pokemon:any)=>{
          const res = await fetch(pokemon.url);
          const detail = await res.json();
          return{
            name:pokemon.name,
            image:detail.sprites.front_default,
            imageback:detail.sprites.back_default,
            types:detail.types
          };
        })
      );
      setpokemon(details)
      console.log(data.results)
    }
    catch(e){
      console.log(e)
    }
    
  }
  return (
   <ScrollView contentContainerStyle={{gap:16,
    padding:16
   }}>
     {pokemon.map((poke)=>(
      <Link
      key={poke.name}
      style={{
        // @ts-ignore
        backgroundColor:colortype[poke.types[0].type.name],
        padding:20,
        borderRadius:20}}
        href={{pathname:"/details",params:{name:poke.name}}}>
        
      <View> 
      
       <Text style={styles.name}>{poke.name}</Text>
       <Text style={styles.type}>{poke.types[0].type.name}</Text>
       <View style={{flexDirection:"row"}}>
      <Image
      source={{uri:poke.image}}
      style={{width:150, 
        height:150
      }}
      /><Image
      source={{uri:poke.imageback}}
      style={{width:150, 
        height:150
      }}
      />
     </View>
      </View>
      </Link>
     ))}
   </ScrollView>
  );
}

const styles = StyleSheet.create({
  name:{
    fontSize:28,
    fontWeight:"bold",
    textAlign:"center"
  },
   type:{
    fontSize:20,
    fontWeight:"bold",
    color:"gray",
    textAlign:"center"
  }

})
// import { useEffect, useState } from "react";
// import { Image, ScrollView, Text, View, StyleSheet } from "react-native";

// interface Pokemon {
//   name: string;
//   image: string;
// }

// interface PokemonApiResult {
//   name: string;
//   url: string;
// }

// export default function Index() {

//   const [pokemon, setPokemon] = useState<Pokemon[]>([]);

//   useEffect(() => {
//     fetchPokemon();
//   }, []);

//   async function fetchPokemon() {
//     try {

//       const response = await fetch(
//         "https://pokeapi.co/api/v2/pokemon/?limit=20"
//       );

//       const data = await response.json();

//       const details = await Promise.all(
//         data.results.map(async (pokemon: PokemonApiResult) => {

//           const res = await fetch(pokemon.url);

//           const detail = await res.json();

//           return {
//             name: pokemon.name,
//             image: detail.sprites.front_default,
//           };

//         })
//       );

//       console.log(details);

//       setPokemon(details);

//     } catch (error) {
//       console.log("Error fetching pokemon:", error);
//     }
//   }

//   return (
//     <ScrollView style={styles.container}>

//       {pokemon.map((poke) => (
//         <View key={poke.name} style={styles.card}>

//           <Image
//             source={{ uri: poke.image }}
//             style={styles.image}
//           />

//           <Text style={styles.text}>
//             {poke.name.toUpperCase()}
//           </Text>

//         </View>
//       ))}

//     </ScrollView>
//   );
// }

// const styles = StyleSheet.create({

//   container: {
//     flex: 1,
//     padding: 20,
//     marginTop: 40,
//   },

//   card: {
//     alignItems: "center",
//     marginBottom: 25,
//     backgroundColor: "#f2f2f2",
//     padding: 15,
//     borderRadius: 12,
//   },

//   image: {
//     width: 120,
//     height: 120,
//   },

//   text: {
//     fontSize: 20,
//     fontWeight: "bold",
//     marginTop: 10,
//   },

// });