import React, { useState } from "react";
import "./Forest.css";

const ForestLoginSignup = () => {
  const [isSignup, setIsSignup] = useState(false);

  // Login form state
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [loginErrors, setLoginErrors] = useState({});

  // Signup form state
  const [signupEmail, setSignupEmail] = useState("");
  const [signupPassword, setSignupPassword] = useState("");
  const [signupConfirmPassword, setSignupConfirmPassword] = useState("");
  const [signupErrors, setSignupErrors] = useState({});

  // Email validation regex (simple)
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  // Validate login form inputs
  const validateLogin = () => {
    const errors = {};
    if (!loginEmail) {
      errors.email = "Email is required.";
    } else if (!emailRegex.test(loginEmail)) {
      errors.email = "Please enter a valid email address.";
    }

    if (!loginPassword) {
      errors.password = "Password is required.";
    }

    setLoginErrors(errors);
    return Object.keys(errors).length === 0;
  };

  // Validate signup form inputs
  const validateSignup = () => {
    const errors = {};
    if (!signupEmail) {
      errors.email = "Email is required.";
    } else if (!emailRegex.test(signupEmail)) {
      errors.email = "Please enter a valid email address.";
    }

    if (!signupPassword) {
      errors.password = "Password is required.";
    }

    if (!signupConfirmPassword) {
      errors.confirmPassword = "Please confirm your password.";
    } else if (signupPassword !== signupConfirmPassword) {
      errors.confirmPassword = "Passwords do not match.";
    }

    setSignupErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    if (validateLogin()) {
      alert(
        `Logging in with\nEmail: ${loginEmail}\nPassword: ${loginPassword}`
      );
      // Clear form or proceed with login logic
    }
  };

  const handleSignupSubmit = (e) => {
    e.preventDefault();
    if (validateSignup()) {
      alert(
        `Signing up with\nEmail: ${signupEmail}\nPassword: ${signupPassword}`
      );
      // Clear form or proceed with signup logic
    }
  };

  return (
    <>
      <main className="scene" aria-label="Forest themed login and signup form">
        <section className={`card ${isSignup ? "is-flipped" : ""}`}>
          {/* Login Form */}
          <form
            className="card-face front"
            onSubmit={handleLoginSubmit}
            noValidate
            aria-hidden={isSignup}
            aria-label="Login form"
          >
            <h1 className="login-title">Forest Login</h1>

            <label htmlFor="login-email">Email</label>
            <input
              id="login-email"
              type="email"
              placeholder="you@example.com"
              value={loginEmail}
              onChange={(e) => {
                setLoginEmail(e.target.value);
                if (loginErrors.email) {
                  setLoginErrors((prev) => ({ ...prev, email: undefined }));
                }
              }}
              required
              aria-required="true"
              autoComplete="username"
              aria-describedby="login-email-error"
            />
            <div
              id="login-email-error"
              className="error-message"
              role="alert"
              aria-live="assertive"
            >
              {loginErrors.email || ""}
            </div>

            <label htmlFor="login-password">Password</label>
            <input
              id="login-password"
              type="password"
              placeholder="••••••••"
              value={loginPassword}
              onChange={(e) => {
                setLoginPassword(e.target.value);
                if (loginErrors.password) {
                  setLoginErrors((prev) => ({ ...prev, password: undefined }));
                }
              }}
              required
              aria-required="true"
              autoComplete="current-password"
              aria-describedby="login-password-error"
            />
            <div
              id="login-password-error"
              className="error-message"
              role="alert"
              aria-live="assertive"
            >
              {loginErrors.password || ""}
            </div>

            <button
              type="submit"
              className="submit-btn"
              aria-label="Log in"
              disabled={
                Object.keys(loginErrors).length > 0 ||
                !loginEmail ||
                !loginPassword
              }
            >
              Log In
            </button>

            <p className="toggle-text">
              Don't have an account?
              <button
                type="button"
                onClick={() => {
                  setIsSignup(true);
                  setLoginErrors({});
                }}
                aria-label="Switch to sign up form"
              >
                Sign up
              </button>
            </p>
          </form>

          {/* Signup Form */}
          <form
            className="card-face back"
            onSubmit={handleSignupSubmit}
            noValidate
            aria-hidden={!isSignup}
            aria-label="Sign up form"
          >
            <h1 className="signup-title">Forest Sign Up</h1>

            <label htmlFor="signup-email">Email</label>
            <input
              id="signup-email"
              type="email"
              placeholder="you@example.com"
              value={signupEmail}
              onChange={(e) => {
                setSignupEmail(e.target.value);
                if (signupErrors.email) {
                  setSignupErrors((prev) => ({ ...prev, email: undefined }));
                }
              }}
              required
              aria-required="true"
              autoComplete="username"
              aria-describedby="signup-email-error"
            />
            <div
              id="signup-email-error"
              className="error-message"
              role="alert"
              aria-live="assertive"
            >
              {signupErrors.email || ""}
            </div>

            <label htmlFor="signup-password">Password</label>
            <input
              id="signup-password"
              type="password"
              placeholder="••••••••"
              value={signupPassword}
              onChange={(e) => {
                setSignupPassword(e.target.value);
                if (signupErrors.password) {
                  setSignupErrors((prev) => ({ ...prev, password: undefined }));
                }
                if (
                  signupErrors.confirmPassword &&
                  signupConfirmPassword === e.target.value
                ) {
                  setSignupErrors((prev) => ({
                    ...prev,
                    confirmPassword: undefined,
                  }));
                }
              }}
              required
              aria-required="true"
              autoComplete="new-password"
              aria-describedby="signup-password-error"
            />
            <div
              id="signup-password-error"
              className="error-message"
              role="alert"
              aria-live="assertive"
            >
              {signupErrors.password || ""}
            </div>

            <label htmlFor="signup-confirm-password">Confirm Password</label>
            <input
              id="signup-confirm-password"
              type="password"
              placeholder="••••••••"
              value={signupConfirmPassword}
              onChange={(e) => {
                setSignupConfirmPassword(e.target.value);
                if (signupErrors.confirmPassword) {
                  setSignupErrors((prev) => ({
                    ...prev,
                    confirmPassword: undefined,
                  }));
                }
                if (signupPassword === e.target.value) {
                  setSignupErrors((prev) => ({
                    ...prev,
                    confirmPassword: undefined,
                  }));
                }
              }}
              required
              aria-required="true"
              autoComplete="new-password"
              aria-describedby="signup-confirm-password-error"
            />
            <div
              id="signup-confirm-password-error"
              className="error-message"
              role="alert"
              aria-live="assertive"
            >
              {signupErrors.confirmPassword || ""}
            </div>

            <button
              type="submit"
              className="submit-btn"
              aria-label="Sign up"
              disabled={
                Object.keys(signupErrors).length > 0 ||
                !signupEmail ||
                !signupPassword ||
                !signupConfirmPassword
              }
            >
              Sign Up
            </button>

            <p className="toggle-text">
              Already have an account?
              <button
                type="button"
                onClick={() => {
                  setIsSignup(false);
                  setSignupErrors({});
                }}
                aria-label="Switch to login form"
              >
                Log in
              </button>
            </p>
          </form>
        </section>
      </main>
    </>
  );
};

export default ForestLoginSignup;
