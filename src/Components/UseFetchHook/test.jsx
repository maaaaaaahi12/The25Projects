import { useFetch } from "./index";

export function TestHook() {
  const { data, loading, error } = useFetch("https://dummyjson.com/products");
  console.log(error, data?.products, loading);
  return (
    <div>
      <h1>UseFetch Hook</h1>
      {loading && <p>Loading...</p>}
      {error && <p>{error}</p>}
      {data ? data?.products?.map((item) => <p>{item.title}</p>) : null}
    </div>
  );
}
