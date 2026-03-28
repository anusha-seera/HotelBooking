const ACCESS_KEY = "YOUR_UNSPLASH_ACCESS_KEY";

export const fetchHotelImage = async (city) => {
  try {
    const res = await fetch(
      `https://api.unsplash.com/search/photos?query=hotel ${city}&per_page=10&client_id=${ACCESS_KEY}`
    );

    const data = await res.json();

    if (data.results.length > 0) {
      // 🔥 RANDOM IMAGE FROM RESULTS
      const randomIndex = Math.floor(Math.random() * data.results.length);
      return data.results[randomIndex].urls.small;
    }

    return "https://via.placeholder.com/400x300";
  } catch (err) {
    console.error(err);
    return "https://via.placeholder.com/400x300";
  }
};