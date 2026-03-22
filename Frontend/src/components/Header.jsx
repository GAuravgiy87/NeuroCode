import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { FaSpinner } from "react-icons/fa6";
import { SiIfixit } from "react-icons/si";
import { RxMoon, RxSun } from "react-icons/rx";
import { VscMenu } from "react-icons/vsc";
import Swal from "sweetalert2/dist/sweetalert2.js";
import "sweetalert2/src/sweetalert2.scss";
import {
  SESSION_STORAGE_SHARELINKS_KEY,
  SESSION_STORAGE_FETCH_STATUS_KEY,
  LOCAL_STORAGE_TOKEN_KEY,
  LOCAL_STORAGE_USERNAME_KEY,
  LOCAL_STORAGE_LOGIN_KEY,
  LOCAL_STORAGE_THEME_KEY,
  LOCAL_STORAGE_GOOGLE_USER,
  BACKEND_API_URL,
} from "../utils/constants";

const Header = ({ isDarkMode, toggleTheme }) => {
  const [username, setUsername] = useState("");
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isLoading, setLoading] = useState(true);

  const baseUrl = window.location.origin;

  const clearAuthState = () => {
    localStorage.removeItem(LOCAL_STORAGE_TOKEN_KEY);
    localStorage.removeItem(LOCAL_STORAGE_USERNAME_KEY);
    localStorage.removeItem(LOCAL_STORAGE_LOGIN_KEY);
    localStorage.removeItem(LOCAL_STORAGE_GOOGLE_USER);
    sessionStorage.removeItem(SESSION_STORAGE_SHARELINKS_KEY);
    sessionStorage.removeItem(SESSION_STORAGE_FETCH_STATUS_KEY);
  };

  useEffect(() => {
    const token = localStorage.getItem(LOCAL_STORAGE_TOKEN_KEY);
    const storedUsername = localStorage.getItem(LOCAL_STORAGE_USERNAME_KEY);
    const login = localStorage.getItem(LOCAL_STORAGE_LOGIN_KEY);

    if (token && storedUsername && login === "true") {
      fetchUserData(token, storedUsername);
    } else {
      clearAuthState();
      setIsLoggedIn(false);
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const handleStorageChange = (event) => {
      if (event.key === LOCAL_STORAGE_GOOGLE_USER) {
        clearAuthState();
        setIsLoggedIn(false);
        setUsername("");
        location.reload();
      }
    };

    const timerId = setTimeout(() => {
      const token = localStorage.getItem(LOCAL_STORAGE_TOKEN_KEY);
      if (!token && !isLoggedIn) return;
      window.addEventListener("storage", handleStorageChange);
    }, 2000);

    return () => {
      clearTimeout(timerId);
      window.removeEventListener("storage", handleStorageChange);
    };
  }, [isLoggedIn]);

  useEffect(() => {
    (() => {
      const savedTheme = localStorage.getItem(LOCAL_STORAGE_THEME_KEY);
      const isDarkMode = savedTheme === "dark";
      document.documentElement.classList.toggle("dark", isDarkMode);

      const validKeys = [
        LOCAL_STORAGE_THEME_KEY,
        LOCAL_STORAGE_TOKEN_KEY,
        LOCAL_STORAGE_USERNAME_KEY,
        LOCAL_STORAGE_LOGIN_KEY,
      ];

      window.addEventListener("storage", (event) => {
        if (validKeys.includes(event.key)) {
          location.reload();
        }
      });
    })();
  }, []);

  const fetchUserData = async (token, storedUsername) => {
    try {
      const response = await fetch(`${BACKEND_API_URL}/api/protected`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      const data = await response.json();

      if (data.username) {
        if (data.username !== storedUsername) {
          clearAuthState();
          setIsLoggedIn(false);
          setUsername("");
          location.reload();
          return;
        }
        setUsername(data.username);
        setIsLoggedIn(true);
      } else {
        clearAuthState();
        setIsLoggedIn(false);
        setUsername("");
        location.reload();
      }
    } catch (error) {
      location.reload();
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    Swal.fire({
      title: "Are you sure?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Yes, log me out!",
      cancelButtonText: "No, cancel!",
      confirmButtonColor: "#da4242",
      reverseButtons: true,
      allowOutsideClick: false,
    }).then((result) => {
      if (result.isConfirmed) {
        clearAuthState();
        setIsLoggedIn(false);
        setUsername("");
        location.reload();
      }
    });
  };

  const formatUsername = (username) => {
    if (username.length > 15) {
      return `${username.slice(0, 5)}...${username.slice(-5)}`;
    }
    return username;
  };

  useEffect(() => {
    if (isLoading) {
      document.body.classList.add("overflow-hidden");
    } else {
      document.body.classList.remove("overflow-hidden");
    }
  }, [isLoading]);

  return (
    <>
      {isLoading && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex justify-center items-center z-50">
          <div className="flex items-center gap-3 bg-[#1e1e2e] border border-[#45475a] px-6 py-4 rounded-lg shadow-2xl">
            <FaSpinner className="text-3xl text-indigo-400 animate-spin" />
            <span className="text-sm font-mono text-[#cdd6f4]">Loading NeuroCode...</span>
          </div>
        </div>
      )}

      {/* Title bar */}
      <div className="ide-statusbar justify-between select-none">
        <div className="flex items-center gap-3">
          <img src="/logo.svg" alt="NeuroCode" className="w-4 h-4" />
          <span className="font-semibold tracking-wide">NeuroCode</span>
          <span className="opacity-60">by Gaurav Singh</span>
        </div>
        <div className="flex items-center gap-4 text-xs opacity-80">
          <span>v1.0.0</span>
          <span>AI-Powered IDE</span>
        </div>
      </div>

      {/* Main header / menu bar */}
      <header
        style={{ background: "var(--ide-sidebar)", borderBottom: "1px solid var(--ide-border)" }}
        className="text-[#cdd6f4] relative z-10"
      >
        <div className="max-w-screen-xl mx-auto flex justify-between items-center px-4 py-2">
          {/* Logo + name */}
          <Link
            to={`${baseUrl}`}
            aria-label="Go to NeuroCode homepage"
            className="flex items-center gap-2 hover:opacity-80 transition-opacity focus:outline-none"
          >
            <img src="/logo.svg" alt="NeuroCode logo" className="w-7 h-7" />
            <span
              style={{ fontFamily: "'JetBrains Mono', monospace" }}
              className="text-lg font-bold text-indigo-400 tracking-tight"
            >
              NeuroCode
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-1">
            {isLoggedIn ? (
              <>
                <Link
                  to={`${baseUrl}/account/${username}`}
                  className="px-3 py-1.5 text-sm rounded hover:bg-[#313244] transition-colors focus:outline-none text-[#cdd6f4]"
                  title={username.trim()}
                  aria-label={`Go to ${formatUsername(username)}'s account`}
                >
                  <span className="text-indigo-400 mr-1">~</span>
                  {formatUsername(username)}
                </Link>
                <button
                  onClick={handleLogout}
                  className="px-3 py-1.5 text-sm rounded hover:bg-[#313244] transition-colors cursor-pointer focus:outline-none text-[#f38ba8]"
                  disabled={isLoading}
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link
                  to={`${baseUrl}/login`}
                  className="px-3 py-1.5 text-sm rounded hover:bg-[#313244] transition-colors focus:outline-none text-[#cdd6f4]"
                  aria-label="Go to Login page"
                >
                  Login
                </Link>
                <Link
                  to={`${baseUrl}/register`}
                  className="px-3 py-1.5 text-sm rounded bg-indigo-600 hover:bg-indigo-500 transition-colors focus:outline-none text-white"
                  aria-label="Go to Register page"
                >
                  Register
                </Link>
              </>
            )}

            <button
              onClick={toggleTheme}
              className="ml-2 p-1.5 rounded hover:bg-[#313244] transition-colors cursor-pointer focus:outline-none"
              title="Toggle theme"
            >
              {isDarkMode ? (
                <RxMoon className="text-[#cdd6f4] text-base" />
              ) : (
                <RxSun className="text-[#cdd6f4] text-base" />
              )}
            </button>
          </nav>

          {/* Mobile controls */}
          <div className="flex items-center gap-2 md:hidden">
            <button
              onClick={toggleTheme}
              className="p-1.5 rounded hover:bg-[#313244] transition-colors cursor-pointer focus:outline-none"
            >
              {isDarkMode ? (
                <RxMoon className="text-[#cdd6f4]" />
              ) : (
                <RxSun className="text-[#cdd6f4]" />
              )}
            </button>
            <button
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              className="p-1.5 rounded hover:bg-[#313244] transition-colors focus:outline-none"
            >
              {!isDropdownOpen ? (
                <VscMenu className="text-[#cdd6f4] text-lg" />
              ) : (
                <SiIfixit className="text-[#cdd6f4] text-lg" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile dropdown */}
        {isDropdownOpen && (
          <div
            style={{ borderTop: "1px solid var(--ide-border)", background: "var(--ide-sidebar)" }}
            className="md:hidden px-4 py-3 space-y-2"
          >
            {isLoggedIn ? (
              <>
                <Link
                  to={`${baseUrl}/account/${username}`}
                  className="block text-sm text-center py-2 rounded hover:bg-[#313244] text-[#cdd6f4]"
                  title={username.trim()}
                  onClick={() => setIsDropdownOpen(false)}
                >
                  <span className="text-indigo-400 mr-1">~</span>
                  {formatUsername(username)}'s Account
                </Link>
                <button
                  onClick={() => { handleLogout(); setIsDropdownOpen(false); }}
                  className="block w-full text-sm text-center py-2 rounded hover:bg-[#313244] text-[#f38ba8] cursor-pointer"
                  disabled={isLoading}
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  className="block text-sm text-center py-2 rounded hover:bg-[#313244] text-[#cdd6f4]"
                  onClick={() => setIsDropdownOpen(false)}
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  className="block text-sm text-center py-2 rounded bg-indigo-600 hover:bg-indigo-500 text-white"
                  onClick={() => setIsDropdownOpen(false)}
                >
                  Register
                </Link>
              </>
            )}
          </div>
        )}
      </header>
    </>
  );
};

export default Header;
