import { Outlet, useLocation } from "react-router";
import { Check, ChevronRight } from "lucide-react";
import loginBanner from "../../assets/images/login_banner.webp";
import registerBanner from "../../assets/images/register_banner.webp";

const banners = {
  "/login": loginBanner,
  "/register": registerBanner,
};

// Shown only on the register page
const Stepper = () => (
  <div className="flex items-center gap-3 overflow-x-auto whitespace-nowrap border-b border-border px-5 py-3 text-sm">
    <span className="flex items-center gap-2 rounded-lg bg-success/15 px-3 py-1.5 font-medium text-foreground">
      <span className="flex h-5 w-5 items-center justify-center rounded-full bg-success-light text-background">
        <Check size={12} strokeWidth={3} />
      </span>
      Create Account
    </span>
    <ChevronRight size={16} className="text-muted-foreground" />
    <span className="text-muted-foreground">2. Organization & Workspace</span>
    <ChevronRight size={16} className="text-muted-foreground" />
    <span className="text-muted-foreground">3. Invite Team</span>
  </div>
);

const AuthLayout = () => {
  const { pathname } = useLocation();
  const banner = banners[pathname] || loginBanner;
  const isRegister = pathname === "/register";

  // Register only: tighter spacing so the page does not scroll
  const compact = isRegister
    ? "[&_form]:space-y-3 [&_form_.grid]:gap-3 [&_input:not([type='checkbox'])]:py-2"
    : "";

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <div
        className={`mx-auto flex w-full max-w-[1280px] flex-1 flex-col justify-center gap-5 px-6 lg:px-12 ${
          isRegister ? "py-4" : "py-6"
        }`}
      >
        {/* Header: logo */}
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-border bg-surface-elevated">
            <svg width="24" height="24" viewBox="0 0 48 48" fill="none">
              <path d="M4 8h12l8 20 8-20h12L28 42H20L4 8Z" fill="#2f855a" />
            </svg>
          </div>
          <div>
            <p className="text-lg font-semibold leading-tight">VarynT</p>
            <p className="text-xs text-muted-foreground">
              Feature Flagging & Experimentation Platform
            </p>
          </div>
        </div>

        {/* Two equal cards */}
        <div className="grid gap-12 lg:grid-cols-2">
          {/* Left card: (stepper) + form */}
          <div
            className={`flex flex-col overflow-hidden rounded-2xl border border-border bg-surface shadow-xl shadow-black/20
              [&_input:not([type='checkbox'])]:bg-background/50
              [&_button.w-full:not([type='submit'])]:bg-background/50
              [&_button.w-full:not([type='submit']):hover]:bg-surface-elevated
              ${compact}`}
          >
            {isRegister && <Stepper />}
            <div
              className={`flex flex-1 flex-col justify-center ${
                isRegister ? "p-5 sm:p-6" : "p-6 sm:p-8"
              }`}
            >
              <Outlet />
            </div>
          </div>

          {/* Right card: banner image (hidden on mobile/tablet) */}
          <div className="relative hidden overflow-hidden rounded-2xl border border-border bg-surface shadow-xl shadow-black/20 lg:block">
            {isRegister ? (
              <>
                {/* Blurred copy fills any empty space so edges blend in */}
                <img
                  src={banner}
                  alt=""
                  aria-hidden="true"
                  className="absolute inset-0 h-full w-full scale-125 object-cover opacity-70 blur-2xl"
                />
                {/* Full banner, never cropped */}
                <img
                  src={banner}
                  alt="VarynT platform"
                  className="absolute inset-0 h-full w-full object-contain object-center"
                />
              </>
            ) : (
              <img
                src={banner}
                alt="VarynT platform"
                className="absolute inset-0 h-full w-full object-cover object-center"
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuthLayout;