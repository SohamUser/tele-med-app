import React, { useEffect, useRef, useState } from "react";
import { Dimensions, FlatList, Image, View } from "react-native";

const { width } = Dimensions.get("window");

const images = [
  {
    id: 1,
    text: "Drink 8 glasses of water daily",
    img: "https://imgs.search.brave.com/tmHo6r3aQS62M7ASiIAjvU39e1PL01oBoIQAZr1EhGw/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9pbWFn/ZXMubGl2ZW1pbnQu/Y29tL3JmL0ltYWdl/LTYyMXg0MTQvTGl2/ZU1pbnQvUGVyaW9k/Mi8yMDE4LzAzLzE0/L1Bob3Rvcy9Qcm9j/ZXNzZWQvaGVhbHRo/LWtpWEgtLTYyMXg0/MTRATGl2ZU1pbnQu/SlBH" // your base64 string
  },
  {
    id: 2,
    text: "Exercise regularly",
    img: "https://imgs.search.brave.com/7q3_FDjGDY1ylwxJjYVg-XQ41lcHoeJsknppAdWoCOI/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9tZWRp/YS5nZXR0eWltYWdl/cy5jb20vaWQvMjE2/MzYzMzEwMS92aWRl/by9mZW1hbGUtaW5k/aWFuLWRvY3Rvci1l/eGFtaW5pbmctYS1y/dXJhbC1zZW5pb3It/d29tYW4tcGF0aWVu/dC13aXRoLXN0ZXRo/b3Njb3BlLWR1cmlu/Zy1ob3VzZS5qcGc_/cz02NDB4NjQwJms9/MjAmYz1mck1McjJa/SjRvYnZINmRERkFu/aW9OZ3RwS2Nuc1R6/MjhnbW02M1BGRmNz/PQ" 
  },
  {
    id: 3,
    text: "Eat fruits and vegetables",
    img: "https://imgs.search.brave.com/sIl8QHjA3UCU7BPwjpwLtwC89IRLIGypg-xX1B3jgvM/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly90aHVt/YnMuZHJlYW1zdGlt/ZS5jb20vYi9ydXJh/bC1wYXRpZW50cy13/YWl0aW5nLWRvY3Rv/cnMtaG9zcGl0YWwt/MzQ4NDI0MTYuanBn" 
  },
];

export default function HealthTipsCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const flatListRef = useRef<FlatList>(null);

  useEffect(() => {
    const interval = setInterval(() => {
      let nextIndex = (currentIndex + 1) % images.length;
      setCurrentIndex(nextIndex);
      flatListRef.current?.scrollToIndex({
        index: nextIndex,
        animated: true,
      });
    }, 3000); // ⏰ auto-scroll every 3s

    return () => clearInterval(interval);
  }, [currentIndex]);

  return (
    <FlatList
      ref={flatListRef}
      data={images}
      keyExtractor={(item) => item.id.toString()}
      horizontal
      pagingEnabled
      showsHorizontalScrollIndicator={false}
      renderItem={({ item }) => (
        <View
          style={{
            width,
            padding: 16,
            alignItems: "center",
          }}
        >
          <Image
            source={{ uri: item.img }}
            style={{ width: width * 0.9, height: 200, borderRadius: 12 }}
            resizeMode="cover"
          />
          {/* <Text style={{ marginTop: 10, fontSize: 18, fontWeight: "600" }}>
            {item.text}
          </Text> */}
        </View>
      )}
    />
  );
}
