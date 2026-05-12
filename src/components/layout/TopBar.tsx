"use client";

import { useState, useRef, useEffect } from "react";
import { usePathname } from "next/navigation";
import { useUser } from "@/context/UserContext";
import { Play, ChevronDown, LogOut, Menu } from "lucide-react";
import LogoutModal from "@/components/shared/LogoutModal";

interface TopBarProps {
  onMobileMenuOpen: () => void;
}

export default function TopBar({ onMobileMenuOpen }: TopBarProps) {
  const pathname = usePathname();
  const { profile } = useUser();

  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [logoutModalOpen, setLogoutModalOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const pageTitle =
    pathname === "/dashboard/feedback-history"
      ? "Feedback History"
      : "Dashboard";


  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const avatarInitial = profile?.firstName?.[0]?.toUpperCase() || "U";

  return (
    <>
      <header className="relative flex items-center justify-between border-b border-[var(--hintro-border-disabled-subtle)] bg-[var(--hintro-bg-primary)] px-4 py-3 lg:px-6">

        <div className="flex items-center gap-3">
          <button
            onClick={onMobileMenuOpen}
            className="lg:hidden p-1 cursor-pointer"
            aria-label="Open menu"
          >
            <Menu className="h-5 w-5 text-[var(--hintro-text-secondary)]" />
          </button>

          <h1 className="hidden lg:block text-lg font-semibold text-[var(--hintro-text-secondary-hover)]">
            {pageTitle}
          </h1>
        </div>


        <h1 className="lg:hidden absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-base font-semibold text-[var(--hintro-text-secondary-hover)]">
          {pageTitle}
        </h1>


        <div className="flex items-center gap-3">

          <button className="hidden sm:flex items-center gap-2 h-9 px-4 rounded-[var(--radius-md)] border border-[var(--hintro-border-primary)] bg-[var(--hintro-bg-primary)] text-sm font-medium text-[var(--hintro-text-secondary)] hover:bg-[var(--hintro-bg-primary-hover)] transition-colors cursor-pointer">
            <Play className="h-3.5 w-3.5 fill-current" />
            Watch Tutorial
          </button>

          <div className="relative" ref={dropdownRef}>
            <button
              onClick={() => setDropdownOpen(!dropdownOpen)}
              className="flex items-center gap-1.5 cursor-pointer"
              aria-label="User menu"
            >
              <div className="h-8 w-8 rounded-full bg-[var(--hintro-fg-quinary)] flex items-center justify-center overflow-hidden">
                <span className="text-xs font-semibold text-[var(--color-base-white)]">
                  {avatarInitial}
                </span>
              </div>
              <ChevronDown className="h-4 w-4 text-[var(--hintro-fg-quinary)]" />
            </button>

            {dropdownOpen && (
              <div className="absolute right-0 top-full mt-1 w-36 rounded-[var(--radius-md)] border border-[var(--hintro-border-disabled-subtle)] bg-[var(--hintro-bg-primary)] py-1 shadow-lg z-50">
                <button
                  onClick={() => {
                    setDropdownOpen(false);
                    setLogoutModalOpen(true);
                  }}
                  className="flex w-full items-center gap-2 px-3 py-2 text-sm text-[var(--hintro-text-secondary)] hover:bg-[var(--hintro-bg-primary-hover)] cursor-pointer"
                >
                  <LogOut className="h-4 w-4" />
                  Log out
                </button>
              </div>
            )}
          </div>
        </div>
      </header>

      <LogoutModal
        open={logoutModalOpen}
        onClose={() => setLogoutModalOpen(false)}
      />
    </>
  );
}
