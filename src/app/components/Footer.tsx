import { Link, useNavigate } from "react-router";
import { Linkedin, Mail, Github, ChevronDown, KeyRound, Eye } from "lucide-react";
import { useState, useEffect, useRef } from "react";
import { supabase } from "../lib/supabase";
import { useAdminView } from "../contexts/AdminViewContext";

export function Footer() {
  const navigate = useNavigate();
  const { isAdminView, isLoggedIn, toggleAdminView } = useAdminView();
  const [adminMenuOpen, setAdminMenuOpen] = useState(false);
  const [showPasswordModal, setShowPasswordModal] = useState(false);
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [passwordMsg, setPasswordMsg] = useState<{ type: "success" | "error"; text: string } | null>(null);
  const [passwordLoading, setPasswordLoading] = useState(false);
  const adminMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (adminMenuRef.current && !adminMenuRef.current.contains(e.target as Node)) {
        setAdminMenuOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate("/");
  };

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

  return (
    <>
      <footer className="border-t border-border mt-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 py-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* About */}
            <div>
              <h3 className="font-medium mb-3">Vibhav Kamat</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Principal Product Designer specializing in AI, enterprise systems, and public-sector digital infrastructure.
              </p>
            </div>

            {/* Connect */}
            <div>
              <h3 className="font-medium mb-3">Connect</h3>
              <div className="flex gap-4">
                <a
                  href="https://www.linkedin.com/in/vibhav-kamat-504460153/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-foreground transition-colors"
                  aria-label="LinkedIn"
                >
                  <Linkedin size={20} />
                </a>
                <a
                  href="mailto:vibhav.ux8@gmail.com"
                  className="text-muted-foreground hover:text-foreground transition-colors"
                  aria-label="Email"
                >
                  <Mail size={20} />
                </a>
                <a
                  href="https://github.com/jordanchen"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-foreground transition-colors"
                  aria-label="GitHub"
                >
                  <Github size={20} />
                </a>
              </div>
            </div>
          </div>

          <div className="mt-12 pt-8 border-t border-border">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              <p className="text-sm text-muted-foreground">
                © {new Date().getFullYear()} Vibhav Kamat. All rights reserved.
              </p>
              {isLoggedIn ? (
                <div className="flex items-center gap-3">
                  {/* Admin dropdown */}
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
                      <div className="absolute right-0 bottom-full mb-2 w-48 bg-background border border-border rounded-lg shadow-lg py-1 z-50">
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
                      </div>
                    )}
                  </div>

                  <button
                    onClick={handleLogout}
                    className="text-xs text-muted-foreground hover:text-foreground transition-colors"
                  >
                    Logout
                  </button>
                </div>
              ) : (
                <Link
                  to="/admin/login"
                  className="text-xs text-muted-foreground hover:text-foreground transition-colors"
                >
                  Admin Login
                </Link>
              )}
            </div>
          </div>
        </div>
      </footer>

      {/* Password Update Modal */}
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
