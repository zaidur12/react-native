import { Background } from "@react-navigation/elements";
import { useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import { Image, ScrollView, Text, View, StyleSheet } from "react-native";

interface Pokemon {
    name: string;
    image: string;
    types: Pokemontype[];
    statistic: PokemonStats[];
    height: number;
    weight: number
}
interface Pokemontype {
    type: {
        name: string;
        url: string;
    }
}
interface PokemonStats {
    stats: {
        base_stat: number;
        effort: number;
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
export default function Details() {

    const params = useLocalSearchParams();
    console.log(params)
    const [pokemon, setpokemon] = useState<Pokemon | null>(null);


    useEffect(() => {
        fetchPokemoninfo()
    }, [])

    async function fetchPokemoninfo() {
        try {
      const response = await fetch(
        `https://pokeapi.co/api/v2/pokemon/${params.name}`
      );

      const data = await response.json();

      setpokemon({
        name: data.name,
        image: data.sprites.front_default,
        types: data.types,
        statistic: data.stats.map((stat: any) => ({
          stats: {
            basestat: stat.base_stat,
            effort: stat.effort,
          },
        })),
        height: data.height,
        weight: data.weight,
      });
    } catch (e) {
      console.log(e);
    }
  }

  if (!pokemon) {
    return <Text>Loading...</Text>;
  }

    return (
        <ScrollView contentContainerStyle={{
            gap: 16,
            padding: 18
        }}>
               <Image
        source={{ uri: pokemon.image }}
        style={[styles.image,{
            backgroundColor: colortype[pokemon.types[0].type.name],
            borderRadius:20,
            width:355,
            height:250
        }]}
      />

      <Text style={styles.name}>
        {pokemon.name.toUpperCase()}
      </Text>

      <View style={styles.typeContainer}>
        {pokemon.types.map((item, index) => (
          <View
            key={index}
            style={[
              styles.typeBox,
              {
                backgroundColor:
                  colortype[item.type.name] || "gray",
              },
            ]}
          >
            <Text style={styles.typeText}>
              {item.type.name}
            </Text>
          </View>
        ))}
      </View>

      <Text style={styles.info}>
        Height: {pokemon.height}
      </Text>

      <Text style={styles.info}>
        Weight: {pokemon.weight}
      </Text>

        </ScrollView>
    );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    padding: 20,
  },

  image: {
    width: 200,
    height: 200,
  },

  name: {
    fontSize: 30,
    fontWeight: "bold",
    marginVertical: 10,
    textAlign:"center"
  },

  typeContainer: {
    flexDirection: "row",
    gap: 10,
    marginVertical: 10,
  },

  typeBox: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
  },

  typeText: {
    color: "white",
    fontWeight: "bold",
  },

  info: {
    fontSize: 14,
    fontWeight:"regular",
    marginTop: 10,
  },
});