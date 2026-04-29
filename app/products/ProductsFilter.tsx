export default function ProductsFilter() {
  const heavyArray = new Array(5000000).fill(0).map((_, i) => i);

  return (
    <div>
      <h2>필터</h2>
      <p>{heavyArray.length}</p>
    </div>
  );
}
