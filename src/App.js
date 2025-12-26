import { Routes, Route, Navigate } from "react-router-dom";
import BackgroundParticles from "./components/BackgroundParticles";

import Login from "./pages/Login";
import Articles from "./pages/Articles";
import ArticleView from "./pages/ArticleView";
import CreateArticle from "./pages/CreateArticle";
import EditArticle from "./pages/EditArticle";

/* 🔐 Auth Guard */
function PrivateRoute({ children }) {
  const token = localStorage.getItem("token");
  return token ? children : <Navigate to="/login" replace />;
}

/* 👑 Admin Guard */
function AdminRoute({ children }) {
  const role = localStorage.getItem("role");
  return role === "ADMIN" ? children : <Navigate to="/" replace />;
}

function App() {
  return (
    <>
      {/* Global animated background */}
      <BackgroundParticles />

      <Routes>
        {/* Public */}
        <Route path="/login" element={<Login />} />

        {/* Protected */}
        <Route
          path="/"
          element={
            <PrivateRoute>
              <Articles />
            </PrivateRoute>
          }
        />

        <Route
          path="/article/:id"
          element={
            <PrivateRoute>
              <ArticleView />
            </PrivateRoute>
          }
        />

        {/* Admin only */}
        <Route
          path="/create"
          element={
            <PrivateRoute>
              <AdminRoute>
                <CreateArticle />
              </AdminRoute>
            </PrivateRoute>
          }
        />

        <Route
          path="/article/:id/edit"
          element={
            <PrivateRoute>
              <AdminRoute>
                <EditArticle />
              </AdminRoute>
            </PrivateRoute>
          }
        />

        {/* Catch all */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
}

export default App;
