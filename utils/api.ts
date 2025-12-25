export const fetchProducts = async () => {
  const res = await fetch('https://api.example.com/products');
  const data = await res.json();
  return data;
};
