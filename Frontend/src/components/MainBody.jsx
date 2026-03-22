import Header from "./Header";
import Footer from "./Footer";
import EditorRoutes from "../routes/EditorRoutes";

const MainBody = ({ isDarkMode, toggleTheme }) => {
  return (
    <div
      className="min-h-screen flex flex-col select-none"
      style={{ background: "var(--ide-bg)", color: "var(--ide-text)" }}
    >
      <Header isDarkMode={isDarkMode} toggleTheme={toggleTheme} />
      <div className="flex-1 flex flex-col overflow-hidden">
        <EditorRoutes isDarkMode={isDarkMode} />
      </div>
      <Footer />
    </div>
  );
};

export default MainBody;
