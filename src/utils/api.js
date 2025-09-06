import axios from "axios";

const API_URL = "http://localhost:5100/";

/* 
    INSTRUCTION: 
    - Create a function to fetch pokemons from the API. 
    - API call may include query parameters for search and type.
*/
export async function getPokemons(search, type) {
  let full_API_URL = API_URL + "pokemons";
  if (type !== "all" && search !== "") {
    full_API_URL += "?type=" + type + "&search=" + search;
  } else if (type !== "all") {
    full_API_URL += "?type=" + type;
  } else if (search) {
    full_API_URL += "?search=" + search;
  }
  const response = await axios.get(full_API_URL);
  console.log(full_API_URL);
  return response.data;
}

/* INSTRUCTION: Create a function to fetch types from the API. */
export async function getTypes() {
  const response = await axios.get(API_URL + "types");
  return response.data;
}
