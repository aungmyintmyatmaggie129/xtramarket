import { useState } from "react";
import continueIcon from "./assets/continue.svg";
import emailIcon from "./assets/email.svg";
import groceryShopper from "./assets/grocery-shopper.jpg";
import leafIcon from "./assets/leaf.svg";
import passwordIcon from "./assets/password.svg";
import showPasswordIcon from "./assets/show-password.svg";

function SignInForm() {
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [notice, setNotice] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    setNotice("Sign-in isn't connected yet.");
  }

  return (
    <section
      aria-labelledby="welcome-heading"
      className="login-panel flex w-full max-w-[510px] flex-col gap-[18px] overflow-hidden rounded-[24px] border border-[#d8e4df] bg-white px-5 py-7 shadow-[0_8px_26px_0_#18332814] sm:gap-5 sm:px-[34px] min-[1360px]:max-w-none min-[1360px]:justify-self-stretch"
      data-node-id="3:164"
    >
      <header className="flex flex-col gap-[7px]">
        <p className="text-[11px] font-bold leading-[15px] tracking-[0.11em] text-[#176448]">
          MY ACCOUNT
        </p>
        <h1
          className="text-[32px] font-bold leading-[39px] tracking-[-0.03em] text-[#142a37] sm:text-[37px] sm:leading-[45px]"
          id="welcome-heading"
        >
          Welcome back
        </h1>
        <p className="text-[14px] leading-[21px] text-[#425967]">
          Sign in to your XtraMarket account.
        </p>
      </header>

      <form className="flex flex-col gap-[18px]" onSubmit={handleSubmit}>
        <div className="flex flex-col gap-[11px]">
          <div className="flex flex-col gap-[6px]">
            <label
              className="text-[13px] font-semibold leading-[18px] text-[#142a37]"
              htmlFor="email"
            >
              Email address
            </label>
            <span className="flex h-12 items-center gap-[10px] rounded-[10px] border border-[#d8e4df] px-[13px] focus-within:border-[#176448] focus-within:ring-2 focus-within:ring-[#176448]/15 sm:h-11">
              <img alt="" className="size-[17px] shrink-0" src={emailIcon} />
              <input
                autoComplete="email"
                className="min-w-0 flex-1 bg-transparent text-[14px] font-normal leading-5 text-[#142a37] outline-none placeholder:text-[#536775]"
                id="email"
                name="email"
                placeholder="Enter your email address"
                required
                type="email"
              />
            </span>
          </div>

          <div className="flex flex-col gap-[6px]">
            <label
              className="text-[13px] font-semibold leading-[18px] text-[#142a37]"
              htmlFor="password"
            >
              Password
            </label>
            <span className="flex h-12 items-center gap-[10px] rounded-[10px] border border-[#d8e4df] px-[13px] focus-within:border-[#176448] focus-within:ring-2 focus-within:ring-[#176448]/15 sm:h-11">
              <img alt="" className="size-[17px] shrink-0" src={passwordIcon} />
              <input
                autoComplete="current-password"
                className="min-w-0 flex-1 bg-transparent text-[14px] font-normal leading-5 text-[#142a37] outline-none placeholder:text-[#536775]"
                id="password"
                name="password"
                placeholder="Enter your password"
                required
                type={passwordVisible ? "text" : "password"}
              />
              <button
                aria-label={passwordVisible ? "Hide password" : "Show password"}
                className="grid size-[22px] shrink-0 place-items-center rounded focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#176448]"
                onClick={() => setPasswordVisible((visible) => !visible)}
                type="button"
              >
                <img
                  alt=""
                  className="size-[18px]"
                  src={showPasswordIcon}
                />
              </button>
            </span>
          </div>
        </div>

        <div className="flex items-center justify-between gap-3">
          <label className="flex items-center gap-2 text-[13px] leading-[18px] text-[#425967]">
            <input
              className="size-4 shrink-0 accent-[#176448]"
              name="remember"
              type="checkbox"
            />
            <span>Remember me</span>
          </label>
          <button
            className="text-[13px] font-semibold leading-[18px] text-[#176448] hover:underline focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#176448]"
            onClick={() =>
              setNotice("Password recovery isn't connected yet.")
            }
            type="button"
          >
            Forgot password?
          </button>
        </div>

        <button
          className="flex h-[50px] items-center justify-center gap-[9px] rounded-full bg-[#67df8a] text-[15px] font-bold leading-[21px] text-[#192d3e] transition-colors hover:bg-[#58d77d] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#176448] sm:h-12"
          type="submit"
        >
          <span>Log in</span>
          <img alt="" className="size-[17px]" src={continueIcon} />
        </button>

        {notice && (
          <p
            className="-mt-2 text-center text-[13px] leading-[18px] text-[#425967]"
            id="sign-in-notice"
            role="status"
          >
            {notice}
          </p>
        )}
      </form>

      <p className="flex items-center justify-center gap-[6px] text-[13px] leading-[18px]">
        <span className="text-[#425967]">New to XtraMarket?</span>
        <button
          className="font-bold text-[#176448] underline decoration-from-font underline-offset-2 focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#176448]"
          onClick={() => setNotice("Account creation isn't connected yet.")}
          type="button"
        >
          Create an account
        </button>
      </p>
    </section>
  );
}

function GroceryFeature() {
  return (
    <section
      aria-label="Fresh grocery shopping"
      className="hidden min-h-[614px] flex-col overflow-hidden rounded-[24px] bg-[#f2faf1] min-[1360px]:flex"
      data-node-id="3:155"
    >
      <div className="flex flex-col items-start gap-3 px-[38px] pb-[18px] pt-[33px]">
        <div className="flex items-center gap-[6px] rounded-[18px] bg-[#dbf3e5] px-[11px] py-[6px]">
          <img alt="" className="size-4" src={leafIcon} />
          <span className="text-xs font-bold leading-4 text-[#176448]">
            XtraSuperMarket
          </span>
        </div>
        <h2 className="text-[clamp(34px,3.34vw,48px)] font-bold leading-[1.12] tracking-[-0.03em] text-[#142a37]">
          Fresher than Ever
        </h2>
        <p className="text-[15px] leading-[22px] text-[#425967]">
          Sign in to track orders, revisit favorites, and get back to shopping.
        </p>
      </div>
      <img
        alt="Shopper holding a bag of fresh groceries"
        className="min-h-0 w-full flex-1 object-cover object-center"
        src={groceryShopper}
      />
    </section>
  );
}

export default function App() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#f8fbf8] px-4 py-7 sm:px-6 min-[1360px]:px-[clamp(40px,7.22vw,104px)]">
      <div className="grid w-full max-w-[1232px] grid-cols-1 items-center justify-items-center gap-8 min-[1360px]:grid-cols-[minmax(0,616px)_510px] min-[1360px]:justify-between min-[1360px]:gap-8">
        <GroceryFeature />
        <SignInForm />
      </div>
    </main>
  );
}
