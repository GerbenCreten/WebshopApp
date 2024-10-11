import Products from "./Components/Products/Product";
import ProductList from "./Components/Products/ProductList";
import { PRODUCT_DATA } from "./api/mock_data";

function App() {
  return (
    <div className='App'>
       <ProductList/>
    </div>
  );
}

export default App;
