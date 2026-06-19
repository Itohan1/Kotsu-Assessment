import { Provider } from "react-redux";
import { BrowserRouter } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import { store } from "@/store/store";
import AppRoutes from "@/routes/AppRoutes";

const App = () => (
  <Provider store={store}>
    <BrowserRouter>
      <AppRoutes />
      <Toaster
        position="top-center"
        toastOptions={{
          duration: 4000,
          style: { fontSize: "0.9rem" },
        }}
      />
    </BrowserRouter>
  </Provider>
);

export default App;
