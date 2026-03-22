import { useEffect, useState } from "react";
import { apiFetch } from "../utils/apifetch";
import {
  SESSION_STORAGE_SHARELINKS_KEY,
  LOCAL_STORAGE_TOKEN_KEY,
  LOCAL_STORAGE_USERNAME_KEY,
  LOCAL_STORAGE_LOGIN_KEY,
  BACKEND_API_URL,
  TEMP_SHARE_API_URL,
} from "../utils/constants";
import { Link } from "react-router-dom";
import { CgTrash } from "react-icons/cg";
import { HiRefresh } from "react-icons/hi";
import { FiClipboard, FiArrowLeft, FiArrowRight } from "react-icons/fi";
import { MdDone } from "react-icons/md";
import Swal from "sweetalert2/dist/sweetalert2.js";

const SharedLinks = () => {
  const [sharedLinks, setSharedLinks] = useState([]);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [buttonStates, setButtonStates] = useState({});
  const [currentPage, setCurrentPage] = useState(1);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const getItemsPerPage = () => {
    const width = window.innerWidth;
    if (width >= 1024) return 8;
    if (width >= 768) return 6;
    if (width >= 640) return 4;
    return 8;
  };

  const [itemsPerPage, setItemsPerPage] = useState(getItemsPerPage());

  const baseUrl = window.location.origin;

  const buttonColors = [
    "bg-indigo-400",
    "bg-teal-400",
    "bg-yellow-400",
    "bg-red-400",
    "bg-purple-400",
    "bg-lime-400",
    "bg-green-400",
    "bg-pink-400",
    "bg-orange-400",
    "bg-blue-400",
  ];

  const fetchSharedLinks = async () => {
    try {
      const token = localStorage.getItem(LOCAL_STORAGE_TOKEN_KEY);
      const isLogin = localStorage.getItem(LOCAL_STORAGE_LOGIN_KEY);

      if (!token || isLogin !== "true") {
        sessionStorage.removeItem(SESSION_STORAGE_SHARELINKS_KEY);
        return;
      }

      const response = await fetch(`${BACKEND_API_URL}/api/user/sharedLinks`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      });

      if (!response.ok)
        throw new Error(`HTTP error! status: ${response.status}`);

      const data = await response.json();

      if (data.sharedLinks && Array.isArray(data.sharedLinks)) {
        const reversedLinks = data.sharedLinks.reverse();
        sessionStorage.setItem(
          SESSION_STORAGE_SHARELINKS_KEY,
          JSON.stringify(reversedLinks)
        );
        setSharedLinks(reversedLinks);
      }
    } catch {
      Swal.fire("Error", "Error fetching shared links.", "error");
    }
  };

  const clearSessionData = (shareId) => {
    sessionStorage.removeItem(SESSION_STORAGE_SHARELINKS_KEY);
    sessionStorage.removeItem(shareId);
    sessionStorage.removeItem(`__${shareId}Code__`);
    sessionStorage.removeItem(`__${shareId}Output__`);
  };

  const handleDelete = async (shareId) => {
    Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this action!",
      icon: "warning",
      reverseButtons: true,
      showCancelButton: true,
      confirmButtonText: "Yes, delete it!",
      confirmButtonColor: "#da4242",
      cancelButtonText: "Cancel",
      allowOutsideClick: false,
    }).then(async (result) => {
      if (result.isConfirmed) {
        Swal.fire({
          title: "Deleting...",
          text: "Please wait while your code is being deleted.",
          allowOutsideClick: false,
          didOpen: () => {
            Swal.showLoading();
          },
        });

        const linkResponse = await apiFetch(
          `${BACKEND_API_URL}/api/user/sharedLink/${shareId}`,
          {
            method: "DELETE",
          }
        );

        const token = localStorage.getItem(LOCAL_STORAGE_TOKEN_KEY);

        const fileResponse = await apiFetch(
          `${TEMP_SHARE_API_URL}/file/${shareId}/delete`,
          {
            method: "DELETE",
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        if (!fileResponse.ok && !linkResponse.ok) {
          Swal.close();
          Swal.fire("Error", "There was an issue deleting the link.", "error");
          clearSessionData(shareId);
          return;
        }

        if (fileResponse.ok || linkResponse.ok) {
          Swal.close();
          Swal.fire({
            title: "Deleted!",
            text: "The link has been deleted.",
            icon: "success",
            timer: 3000,
          });

          sessionStorage.removeItem(shareId);
          sessionStorage.removeItem(`__${shareId}Code__`);
          sessionStorage.removeItem(`__${shareId}Output__`);

          setSharedLinks((prevLinks) =>
            prevLinks.filter((link) => link.shareId !== shareId)
          );

          const updatedLinks = sharedLinks.filter(
            (link) => link.shareId !== shareId
          );

          const totalPages = Math.ceil(updatedLinks.length / itemsPerPage);

          if (currentPage > totalPages) {
            setCurrentPage(totalPages);
          } else {
            const currentPageStartIndex = (currentPage - 1) * itemsPerPage;
            if (updatedLinks.length <= currentPageStartIndex) {
              setCurrentPage(Math.max(currentPage - 1, 1));
            }
          }
          clearSessionData(shareId);
        } else {
          Swal.close();
          Swal.fire(
            "Error",
            "Failed to delete link. Refresh and try again.",
            "error"
          );
        }
        clearSessionData(shareId);
      }
    });
  };

  const handleCopy = async (shareId) => {
    try {
      const url = `${baseUrl}/${shareId}`;
      await navigator.clipboard.writeText(url.toString());
    } catch (err) {
      Swal.fire({
        icon: "error",
        title: "Failed to copy",
        text: "Could not copy the URL to clipboard.",
      });
    }

    if (buttonStates[shareId]?.timeout) {
      clearTimeout(buttonStates[shareId].timeout);
    }

    setButtonStates((prev) => ({
      ...prev,
      [shareId]: { text: "Copied", icon: <MdDone />, timeout: null },
    }));

    const timeout = setTimeout(() => {
      setButtonStates((prev) => ({
        ...prev,
        [shareId]: { text: "Copy", icon: <FiClipboard /> },
      }));
    }, 1500);

    setButtonStates((prev) => ({
      ...prev,
      [shareId]: { ...prev[shareId], timeout },
    }));
  };

  const handleRefresh = () => {
    let refreshTimeout;

    if (refreshTimeout) {
      clearTimeout(refreshTimeout);
    }

    setIsRefreshing(true);
    sessionStorage.removeItem(SESSION_STORAGE_SHARELINKS_KEY);
    fetchSharedLinks();

    refreshTimeout = setTimeout(() => {
      setIsRefreshing(false);
    }, 500);
  };

  const handleNext = () => {
    setCurrentPage((prev) =>
      Math.min(prev + 1, Math.ceil(sharedLinks.length / itemsPerPage))
    );
  };

  const handlePrev = () => {
    setCurrentPage((prev) => Math.max(prev - 1, 1));
  };

  useEffect(() => {
    const isLogin = localStorage.getItem(LOCAL_STORAGE_LOGIN_KEY);

    if (isLogin !== "true") {
      sessionStorage.removeItem(SESSION_STORAGE_SHARELINKS_KEY);
      setIsLoggedIn(false);
      return;
    }

    const username = localStorage.getItem(LOCAL_STORAGE_USERNAME_KEY);
    if (username) {
      setIsLoggedIn(isLogin === "true" && !!username);
    } else {
      setIsLoggedIn(false);
    }

    if (!isLoggedIn) {
      return;
    }

    const sharedLink = sessionStorage.getItem(SESSION_STORAGE_SHARELINKS_KEY);
    const token = localStorage.getItem(LOCAL_STORAGE_TOKEN_KEY);

    if (
      (sharedLink === null || sharedLink === "[]") &&
      token &&
      isLogin === "true"
    ) {
      fetchSharedLinks();
    } else {
      setSharedLinks(JSON.parse(sharedLink));
    }

    const handleResize = () => {
      setItemsPerPage(getItemsPerPage());
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, [isLoggedIn]);

  const startIndex = (currentPage - 1) * itemsPerPage;
  const visibleLinks = sharedLinks.slice(startIndex, startIndex + itemsPerPage);

  return (
    <div className="px-6 pb-8" style={{ background: "var(--ide-bg)" }}>
      <div className="w-full max-w-screen-lg mx-auto">
        {isLoggedIn && visibleLinks.length > 0 && (
          <>
            {/* Section header */}
            <div
              style={{ borderBottom: "1px solid var(--ide-border)" }}
              className="flex items-center gap-3 mb-4 pb-2"
            >
              <span
                style={{ fontFamily: "'JetBrains Mono', monospace", color: "#6c7086", fontSize: "0.72rem" }}
                className="uppercase tracking-widest"
              >
                Shared Links
              </span>
              <span
                style={{ fontFamily: "'JetBrains Mono', monospace", color: "#a6e3a1", fontSize: "0.7rem" }}
              >
                {sharedLinks.length} file{sharedLinks.length !== 1 ? "s" : ""}
              </span>
              <button
                onClick={handleRefresh}
                disabled={isRefreshing}
                title="Refresh"
                className={`ml-1 p-1 rounded hover:bg-[#313244] cursor-pointer transition-colors ${isRefreshing ? "animate-spin" : ""}`}
              >
                <HiRefresh className="text-[#6c7086] hover:text-[#cdd6f4]" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2">
              {visibleLinks.map(({ title, shareId, expiryTime }, index) => {
                const colorClass = buttonColors[index % buttonColors.length];
                return (
                  <div
                    key={index}
                    className="flex items-center gap-1"
                    style={{ border: "1px solid var(--ide-border)", borderRadius: "4px", background: "var(--ide-sidebar)" }}
                  >
                    <Link
                      to={`${baseUrl}/${shareId}`}
                      aria-label={title}
                      title={`${title}\n${new Date(expiryTime).toLocaleString() || ""}`}
                      className="flex-1 px-3 py-2 text-xs truncate hover:bg-[#313244] transition-colors rounded-l"
                      style={{ fontFamily: "'JetBrains Mono', monospace", color: "#cdd6f4" }}
                    >
                      <span className="mr-1 opacity-50">⬡</span>
                      {title
                        ? `${title.charAt(0).toUpperCase()}${title.length > 22 ? title.slice(1, 22) + "…" : title.slice(1)}`
                        : "Untitled"}
                    </Link>
                    <div className="flex flex-col border-l" style={{ borderColor: "var(--ide-border)" }}>
                      <button
                        onClick={() => handleCopy(shareId)}
                        title="Copy link"
                        className="px-2 py-1.5 hover:bg-[#313244] transition-colors cursor-pointer"
                        style={{ color: "#a6e3a1" }}
                      >
                        {buttonStates[shareId]?.text === "Copied" ? (
                          <MdDone className="text-xs" />
                        ) : (
                          <FiClipboard className="text-xs" />
                        )}
                      </button>
                      <button
                        onClick={() => handleDelete(shareId)}
                        title="Delete"
                        className="px-2 py-1.5 hover:bg-[#313244] transition-colors cursor-pointer border-t"
                        style={{ color: "#f38ba8", borderColor: "var(--ide-border)" }}
                      >
                        <CgTrash className="text-xs" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            {sharedLinks.length > itemsPerPage && (
              <div className="flex justify-between mt-4">
                <button
                  onClick={handlePrev}
                  disabled={currentPage === 1}
                  className="ide-btn ide-btn-copy"
                >
                  <FiArrowLeft /> Previous
                </button>
                <button
                  onClick={handleNext}
                  disabled={currentPage * itemsPerPage >= sharedLinks.length}
                  className="ide-btn ide-btn-copy"
                >
                  Next <FiArrowRight />
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default SharedLinks;
