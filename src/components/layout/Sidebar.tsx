"use client";
import { useMemo } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { useUser } from "@/context/UserContext";
import { getFeedbackEntries } from "@/lib/feedback-store";
import {
  LayoutGrid,
  Phone,
  FileText,
  MessageSquare,
  LifeBuoy,
  Info,
  MessageCircle,
  Gift,
  Download,
  X,
} from "lucide-react";

interface SidebarProps {
  mobileOpen: boolean;
  onMobileClose: () => void;
  onFeedbackClick: () => void;
  feedbackVersion?: number;
}

const topNavItems = [
  { label: "Dashboard", icon: LayoutGrid, href: "/dashboard", locked: false },
  { label: "Call Insights", icon: Phone, href: "#", locked: true },
  { label: "Knowledge Base", icon: FileText, href: "#", locked: true },
  { label: "Prompts", icon: MessageSquare, href: "#", locked: true },
  { label: "Boxy Controls", icon: LifeBuoy, href: "#", locked: true },
];

export default function Sidebar({
  mobileOpen,
  onMobileClose,
  onFeedbackClick,
  feedbackVersion = 0,
}: SidebarProps) {
  const pathname = usePathname();
  const { dashboard } = useUser();

  const isFeedbackHistoryPage = pathname === "/dashboard/feedback-history";
  const isDashboardPage = pathname === "/dashboard";

  // feedbackVersion is used as a dependency to re compute when new feedback is submitted
  const hasFeedbacks = useMemo(() => {
    void feedbackVersion;
    return typeof window !== "undefined" ? getFeedbackEntries().length > 0 : false;
  }, [feedbackVersion]);

  const hoursUsed = dashboard?.usage?.kb_files?.used ?? 0;
  const hoursLimit = dashboard?.usage?.kb_files?.limit ?? 1000;

  return (
    <>
      {/* Mobile overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/40 lg:hidden"
          onClick={onMobileClose}
          aria-hidden="true"
        />
      )}

      <aside
        className={`
          fixed top-0 left-0 z-50 flex h-full w-[75vw] max-w-[300px] flex-col bg-[var(--hintro-bg-primary)] border-r border-[var(--hintro-border-disabled-subtle)]
          transition-transform duration-300 ease-in-out
          lg:translate-x-0 lg:static lg:z-auto lg:w-[216px] lg:max-w-none
          ${mobileOpen ? "translate-x-0" : "-translate-x-full"}
        `}
      >

        <div className="flex items-center justify-between px-4 pt-4 lg:hidden">
          <button
            onClick={onMobileClose}
            className="p-1 cursor-pointer"
            aria-label="Close menu"
          >
            <X className="h-5 w-5 text-[var(--hintro-text-secondary)]" />
          </button>
        </div>

        <div className="hidden lg:flex items-center px-5 pt-5 pb-6">
          <span className="text-xl font-bold text-[var(--hintro-text-secondary-hover)]">
            Hintro
          </span>
        </div>

        {/* nav items */}
        <nav className="flex-1 flex flex-col gap-0.5 px-3">
          {topNavItems.map((item) => {
            const isActive =
              item.href === "/dashboard"
                ? isDashboardPage
                : pathname === item.href;

            return (
              <Link
                key={item.label}
                href={item.locked ? "#" : item.href}
                onClick={(e) => {
                  if (item.locked) e.preventDefault();
                  if (!item.locked) onMobileClose();
                }}
                className={`
                  group flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors
                  ${isActive
                    ? "bg-[var(--hintro-btn-primary-bg)] text-[var(--color-base-white)]"
                    : item.locked
                      ? "text-[var(--hintro-text-secondary)] cursor-not-allowed opacity-80"
                      : "text-[var(--hintro-text-secondary)] hover:bg-[var(--hintro-bg-primary-hover)]"
                  }
                `}
              >
                <item.icon className="h-[18px] w-[18px] flex-shrink-0" />
                <span className="flex-1">{item.label}</span>

                {item.locked && (
                  <Info className="hidden lg:block h-4 w-4 text-[var(--hintro-fg-quinary)]" />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="flex flex-col gap-1 px-3 pb-3">
          {/*bottom section*/}
          <div className="hidden lg:flex flex-col gap-1">
            {isFeedbackHistoryPage ? (
              <>

                <Link
                  href="/dashboard/feedback-history"
                  className="flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium bg-[var(--hintro-btn-primary-bg)] text-[var(--color-base-white)]"
                >
                  <MessageCircle className="h-[18px] w-[18px]" />
                  Feedback History
                </Link>
                <button
                  onClick={onFeedbackClick}
                  className="flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium text-[var(--hintro-text-secondary)] hover:bg-[var(--hintro-bg-primary-hover)] cursor-pointer w-full text-left"
                >
                  <Gift className="h-[18px] w-[18px]" />
                  Feedback
                </button>

                <button className="mt-2 w-full h-9 rounded-full bg-[var(--hintro-text-secondary)] text-[var(--color-base-white)] text-sm font-medium cursor-pointer hover:opacity-90 transition-opacity">
                  Upgrade
                </button>
              </>
            ) : (
              <>

                {hasFeedbacks ? (
                  /* Feedbacks exist → show Feedback History link */
                  <Link
                    href="/dashboard/feedback-history"
                    className="flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium text-[var(--hintro-text-secondary)] hover:bg-[var(--hintro-bg-primary-hover)]"
                  >
                    <MessageCircle className="h-[18px] w-[18px]" />
                    Feedback History
                  </Link>
                ) : (
                  /* No feedbacks → show Download Desktop App */
                  <button
                    className="flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium text-[var(--hintro-text-secondary)] hover:bg-[var(--hintro-bg-primary-hover)] cursor-pointer w-full text-left"
                  >
                    <Download className="h-[18px] w-[18px]" />
                    Download Desktop App
                  </button>
                )}
                <button
                  onClick={onFeedbackClick}
                  className="flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium text-[var(--hintro-text-secondary)] hover:bg-[var(--hintro-bg-primary-hover)] cursor-pointer w-full text-left"
                >
                  <Gift className="h-[18px] w-[18px]" />
                  Feedback
                </button>

                <div className="px-3 py-1.5 text-xs text-[var(--hintro-fg-quinary)]">
                  {hoursUsed} of {hoursLimit} hours used
                </div>

                <button className="w-full h-9 rounded-full bg-[var(--hintro-text-secondary)] text-[var(--color-base-white)] text-sm font-medium cursor-pointer hover:opacity-90 transition-opacity">
                  Upgrade
                </button>

                <p className="mt-2 px-1 text-[10px] text-[var(--hintro-fg-quinary)] text-center">
                  © 2025 Hintro. Made in India 🇮🇳
                </p>
              </>
            )}
          </div>

          {/* Mobile bottom section */}
          <div className="flex lg:hidden flex-col gap-1">
            <Link
              href="/dashboard/feedback-history"
              onClick={onMobileClose}
              className={`flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium ${isFeedbackHistoryPage
                ? "bg-[var(--hintro-btn-primary-bg)] text-[var(--color-base-white)]"
                : "text-[var(--hintro-text-secondary)] hover:bg-[var(--hintro-bg-primary-hover)]"
                }`}
            >
              <MessageCircle className="h-[18px] w-[18px]" />
              Feedback History
            </Link>
            <button
              onClick={() => {
                onFeedbackClick();
                onMobileClose();
              }}
              className="flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium text-[var(--hintro-text-secondary)] hover:bg-[var(--hintro-bg-primary-hover)] cursor-pointer w-full text-left"
            >
              <Gift className="h-[18px] w-[18px]" />
              Feedback
            </button>

            <button className="mt-2 w-full h-9 rounded-full bg-[var(--hintro-text-secondary)] text-[var(--color-base-white)] text-sm font-medium cursor-pointer hover:opacity-90 transition-opacity">
              Upgrade
            </button>
          </div>
        </div>
      </aside>
    </>
  );
}
