import { Link, useLocation } from "react-router";
import { Menu, X, Moon, Sun, ChevronDown, KeyRound, LogOut, Eye } from "lucide-react";
import { House, UserCircle, Briefcase, PenNib, EnvelopeSimple } from "@phosphor-icons/react";
import { useState, useEffect, useRef } from "react";
import logoImage from "figma:asset/d817f10c5a8dcea24cbac0c933d18bd131f71370.png";
import { useAdminView } from "../contexts/AdminViewContext";
import { useTheme } from "../contexts/ThemeContext";
import { supabase } from "../lib/supabase";

export function Navigation() {
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);
  const [adminMenuOpen, setAdminMenuOpen] = useState(false);
  const [showPasswordModal, setShowPasswordModal] = useState(false);
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [passwordMsg, setPasswordMsg] = useState<{ type: "success" | "error"; text: string } | null>(null);
  const [passwordLoading, setPasswordLoading] = useState(false);
  const adminMenuRef = useRef<HTMLDivElement>(null);
  const { isAdminView, isLoggedIn, toggleAdminView } = useAdminView();
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (adminMenuRef.current && !adminMenuRef.current.contains(e.target as Node)) {
        setAdminMenuOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleUpdatePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (newPassword !== confirmPassword) {
      setPasswordMsg({ type: "error", text: "Passwords don't match." });
      return;
    }
    if (newPassword.length < 6) {
      setPasswordMsg({ type: "error", text: "Password must be at least 6 characters." });
      return;
    }
    setPasswordLoading(true);
    const { error } = await supabase.auth.updateUser({ password: newPassword });
    setPasswordLoading(false);
    if (error) {
      setPasswordMsg({ type: "error", text: error.message });
    } else {
      setPasswordMsg({ type: "success", text: "Password updated successfully!" });
      setNewPassword("");
      setConfirmPassword("");
      setTimeout(() => { setShowPasswordModal(false); setPasswordMsg(null); }, 1500);
    }
  };

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    setAdminMenuOpen(false);
  };

  // Scroll to top on route change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  const links = [
    { path: "/", label: "Home", Icon: House },
    { path: "/about", label: "About", Icon: UserCircle },
    { path: "/work", label: "Work", Icon: Briefcase },
    { path: "/blog", label: "Blog", Icon: PenNib },
    { path: "/contact", label: "Contact", Icon: EnvelopeSimple },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <>
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center">
            <img
              src={logoImage}
              alt="Vibhav Kamat UX Portfolio"
              className="h-12 w-auto rounded-[4px]"
            />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {links.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`flex flex-col items-center gap-1.5 transition-all duration-300 group ${
                  isActive(link.path)
                    ? "text-foreground"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <div className={`transition-all duration-300 ${
                  isActive(link.path)
                    ? "text-primary scale-110"
                    : "text-muted-foreground/60 group-hover:text-foreground group-hover:scale-105"
                }`}>
                  <link.Icon size={20} weight="thin" />
                </div>
                <span className={`text-[13px] tracking-[0.01em] transition-all duration-300 ${
                  isActive(link.path) ? "font-semibold" : "font-normal"
                }`}>
                  {link.label}
                </span>
              </Link>
            ))}

            {/* Admin dropdown when logged in */}
            {isLoggedIn && (
              <div className="relative" ref={adminMenuRef}>
                <button
                  onClick={() => setAdminMenuOpen(o => !o)}
                  className={`flex items-center gap-1 text-xs font-medium rounded-full px-3 py-1 border transition-colors duration-300 ${
                    isAdminView
                      ? "text-primary border-primary/30 hover:bg-primary/10"
                      : "text-muted-foreground border-border hover:text-foreground"
                  }`}
                >
                  {isAdminView ? "Admin" : "Preview"}
                  <ChevronDown className="w-3 h-3" />
                </button>

                {adminMenuOpen && (
                  <div className="absolute right-0 top-full mt-2 w-48 bg-background border border-border rounded-lg shadow-lg py-1 z-50">
                    <button
                      onClick={() => { toggleAdminView(); setAdminMenuOpen(false); }}
                      className="w-full flex items-center gap-2 px-4 py-2 text-sm text-left hover:bg-muted transition-colors"
                    >
                      <Eye className="w-4 h-4 text-muted-foreground" />
                      {isAdminView ? "Switch to Preview" : "Switch to Admin"}
                    </button>
                    <button
                      onClick={() => { setShowPasswordModal(true); setAdminMenuOpen(false); }}
                      className="w-full flex items-center gap-2 px-4 py-2 text-sm text-left hover:bg-muted transition-colors"
                    >
                      <KeyRound className="w-4 h-4 text-muted-foreground" />
                      Update Password
                    </button>
                    <div className="border-t border-border my-1" />
                    <button
                      onClick={handleSignOut}
                      className="w-full flex items-center gap-2 px-4 py-2 text-sm text-left text-red-600 hover:bg-red-50 transition-colors"
                    >
                      <LogOut className="w-4 h-4" />
                      Sign Out
                    </button>
                  </div>
                )}
              </div>
            )}

            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="flex flex-col items-center gap-1.5 transition-all duration-300 group text-muted-foreground hover:text-foreground"
              title={theme === 'light' ? 'Switch to Dark Mode' : 'Switch to Light Mode'}
            >
              <div className="transition-all duration-300 group-hover:scale-105">
                {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
              </div>
              <span className="text-[13px] tracking-[0.01em] transition-all duration-300 font-normal">
                {theme === 'light' ? 'Dark' : 'Light'}
              </span>
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2"
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden py-6 border-t border-border">
            <div className="flex flex-col gap-4">
              {links.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className={`flex items-center gap-3 text-base transition-colors ${
                    isActive(link.path)
                      ? "text-foreground"
                      : "text-muted-foreground"
                  }`}
                >
                  <div className={isActive(link.path) ? "text-primary" : "text-muted-foreground/70"}>
                    <link.Icon size={24} weight="light" />
                  </div>
                  <span>{link.label}</span>
                </Link>
              ))}

              {/* Theme Toggle (Mobile) */}
              <button
                onClick={() => {
                  toggleTheme();
                  setIsOpen(false);
                }}
                className="flex items-center gap-3 text-base transition-colors text-muted-foreground"
              >
                <div className="text-muted-foreground/70">
                  {theme === 'light' ? <Moon size={24} /> : <Sun size={24} />}
                </div>
                <span>{theme === 'light' ? 'Dark Mode' : 'Light Mode'}</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>

      {/* Password Update Modal - rendered outside nav so it overlays the full page */}
      {showPasswordModal && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center bg-black/50 backdrop-blur-sm px-4">
          <div className="w-full max-w-sm bg-background border border-border rounded-2xl p-6 shadow-xl">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-9 h-9 rounded-full bg-foreground flex items-center justify-center">
                <KeyRound className="w-4 h-4 text-background" />
              </div>
              <h2 className="text-lg font-medium">Update Password</h2>
            </div>

            <form onSubmit={handleUpdatePassword} className="space-y-4">
              {passwordMsg && (
                <div className={`text-sm px-3 py-2 rounded-lg ${
                  passwordMsg.type === "success"
                    ? "bg-green-50 text-green-700 border border-green-200"
                    : "bg-red-50 text-red-700 border border-red-200"
                }`}>
                  {passwordMsg.text}
                </div>
              )}

              <div>
                <label className="block text-sm font-medium mb-1.5">New Password</label>
                <input
                  type="password"
                  value={newPassword}
                  onChange={e => setNewPassword(e.target.value)}
                  className="w-full px-3 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary text-sm"
                  placeholder="Min. 6 characters"
                  required
                  autoFocus
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1.5">Confirm Password</label>
                <input
                  type="password"
                  value={confirmPassword}
                  onChange={e => setConfirmPassword(e.target.value)}
                  className="w-full px-3 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary text-sm"
                  placeholder="Repeat new password"
                  required
                />
              </div>

              <div className="flex gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => { setShowPasswordModal(false); setPasswordMsg(null); setNewPassword(""); setConfirmPassword(""); }}
                  className="flex-1 py-2 border border-border rounded-lg text-sm hover:bg-muted transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={passwordLoading}
                  className="flex-1 py-2 bg-foreground text-background rounded-lg text-sm font-medium hover:bg-foreground/90 transition-colors disabled:opacity-60"
                >
                  {passwordLoading ? "Saving…" : "Update"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
