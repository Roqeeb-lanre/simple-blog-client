import { Routes, Route } from "react-router";
import NavBar from "./components/NavBar";
import Footer from "./components/Footer";
import PageNotFound from "./components/PageNotFound";
import Landing from "./routes/home/landing";
import About from "./routes/about/About";
import Categories from "./routes/categories/Categories";
import ArticleList from "./routes/article/ArticleList";
import ArticleDetail from "./routes/article/ArticleDetail";
import Contact from "./routes/contact/Contact";
import Login from "./routes/auth/Login";
import Signup from "./routes/auth/Signup";
import ForgotPassword from "./routes/auth/ForgotPassword";
import ResetPassword from "./routes/auth/ResetPassword";
import DashboardLayout from "./routes/dashboard/DashboardLayout";
import Overview from "./routes/dashboard/Overview";
import ArticlesTable from "./routes/dashboard/ArticlesTable";
import ArticleEditor from "./routes/dashboard/ArticleEditor";
import Saved from "./routes/dashboard/Saved";
import Settings from "./routes/dashboard/Settings";
import AdminUsers from "./routes/dashboard/AdminUsers";
import AdminOnly from "./routes/dashboard/AdminOnly";

function App() {
  return (
    <div className="flex min-h-screen flex-col">
      <NavBar />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/about" element={<About />} />
          <Route path="/articles" element={<ArticleList />} />
          <Route path="/articles/:slug" element={<ArticleDetail />} />
          <Route path="/categories" element={<Categories />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/reset-password/:token" element={<ResetPassword />} />
          <Route path="/dashboard" element={<DashboardLayout />}>
            <Route index element={<Overview />} />
            <Route path="articles" element={<ArticlesTable mode="mine" />} />
            <Route path="write" element={<ArticleEditor key="new" />} />
            <Route path="edit/:slug" element={<ArticleEditor key="edit" />} />
            <Route path="saved" element={<Saved />} />
            <Route path="settings" element={<Settings />} />
            <Route path="admin" element={<AdminOnly />}>
              <Route path="users" element={<AdminUsers />} />
              <Route path="articles" element={<ArticlesTable mode="all" />} />
            </Route>
          </Route>
          <Route path="*" element={<PageNotFound />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;