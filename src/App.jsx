import { Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import Watch from "./pages/Watch";
import Search from "./pages/Search";
function App() {
  return (
    <Routes>
      <Route
        path="/"
        element={
          <Layout>{(searchTerm) => <Home searchTerm={searchTerm} />}</Layout>
        }
      />
      <Route
        path="/watch/:id"
        element={
          <Layout>
            {()=><Watch/>}
          </Layout>
        }
      />
      <Route
        path="/Search"
        element={
          <Layout>
            {()=><Search />}
          </Layout>
        }
      />
    </Routes>
  );
}
export default App;
