import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { PageLayout } from "@/components/layouts/page-layout";
import { useState } from "react";
import { Link } from "react-router-dom";
import { Heart, Mail, Lock, Eye, EyeOff } from "lucide-react";
import { GoogleLogin, googleLogout } from '@react-oauth/google';

interface AuthPageProps {
  mode: "login" | "signup";
}

export default function Auth({ mode }: AuthPageProps) {
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [message, setMessage] = useState("");

  const isLogin = mode === "login";

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isLogin) {
      if (formData.email && formData.password) {
        try {
          const res = await fetch('http://localhost:5001/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email: formData.email, password: formData.password })
          });
          const data = await res.json();
          if (res.ok) {
            setMessage('Sign in successful!');
          } else {
            setMessage(data.message || 'Login failed.');
          }
        } catch (err) {
          setMessage('Network error.');
        }
      } else {
        setMessage('Please enter email and password.');
      }
    } else {
      if (
        formData.fullName &&
        formData.email &&
        formData.password &&
        formData.confirmPassword &&
        formData.password === formData.confirmPassword
      ) {
        try {
          const res = await fetch('http://localhost:5001/signup', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ fullName: formData.fullName, email: formData.email, password: formData.password })
          });
          const data = await res.json();
          if (res.ok) {
            setMessage('Account created successfully!');
          } else {
            setMessage(data.message || 'Signup failed.');
          }
        } catch (err) {
          setMessage('Network error.');
        }
      } else {
        setMessage('Please fill all fields correctly.');
      }
    }
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    setMessage(""); // Clear message on input change
  };

  return (
    <PageLayout showNavbar={false}>
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-white to-secondary/10 p-6">
        <div className="w-full max-w-md">
          {/* Logo */}
          <div className="text-center mb-10">
            <Link to="/" className="inline-flex items-center space-x-2">
              <div className="flex items-center justify-center w-14 h-14 bg-gradient-brand rounded-2xl shadow-lg">
                <Heart className="w-8 h-8 text-white" />
              </div>
              <span className="font-heading font-bold text-3xl text-foreground">
                Generations Connect
              </span>
            </Link>
          </div>

          <Card className="shadow-xl border-0 rounded-2xl bg-white">
            <CardHeader className="text-center pb-8">
              <CardTitle className="text-4xl font-heading font-bold text-foreground mb-2">
                {isLogin ? "Welcome Back!" : "Create Your Account"}
              </CardTitle>
              <CardDescription className="text-lg text-muted-foreground mb-2">
                {isLogin 
                  ? "Sign in to continue your conversations"
                  : "Join our community and start making connections"
                }
              </CardDescription>
            </CardHeader>

            <CardContent className="space-y-8">
              <form onSubmit={handleSubmit} className="space-y-6">
                {!isLogin && (
                  <div className="space-y-2">
                    <Label htmlFor="fullName" className="text-base font-semibold">
                      Full Name
                    </Label>
                    <Input
                      id="fullName"
                      type="text"
                      placeholder="Enter your full name"
                      value={formData.fullName}
                      onChange={(e) => handleInputChange("fullName", e.target.value)}
                      className="h-12 text-lg border-muted-foreground/30 focus:border-primary"
                      required
                    />
                  </div>
                )}

                <div className="space-y-2">
                  <Label htmlFor="email" className="text-base font-semibold">
                    Email Address
                  </Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-5 h-5" />
                    <Input
                      id="email"
                      type="email"
                      placeholder="Enter your email"
                      value={formData.email}
                      onChange={(e) => handleInputChange("email", e.target.value)}
                      className="h-12 text-lg pl-10 border-muted-foreground/30 focus:border-primary"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="password" className="text-base font-semibold">
                    Password
                  </Label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-5 h-5" />
                    <Input
                      id="password"
                      type={showPassword ? "text" : "password"}
                      placeholder="Enter your password"
                      value={formData.password}
                      onChange={(e) => handleInputChange("password", e.target.value)}
                      className="h-12 text-lg pl-10 pr-10 border-muted-foreground/30 focus:border-primary"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground hover:text-foreground"
                    >
                      {showPassword ? (
                        <EyeOff className="w-5 h-5" />
                      ) : (
                        <Eye className="w-5 h-5" />
                      )}
                    </button>
                  </div>
                  {!isLogin && (
                    <p className="text-sm text-muted-foreground">
                      Must be at least 8 characters with 1 number and 1 special character
                    </p>
                  )}
                </div>

                {!isLogin && (
                  <div className="space-y-2">
                    <Label htmlFor="confirmPassword" className="text-base font-semibold">
                      Confirm Password
                    </Label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-5 h-5" />
                      <Input
                        id="confirmPassword"
                        type="password"
                        placeholder="Confirm your password"
                        value={formData.confirmPassword}
                        onChange={(e) => handleInputChange("confirmPassword", e.target.value)}
                        className="h-12 text-lg pl-10 border-muted-foreground/30 focus:border-primary"
                        required
                      />
                    </div>
                  </div>
                )}

                <Button type="submit" size="lg" variant="coral" className="w-full rounded-xl text-lg font-bold py-3">
                  {isLogin ? "Sign In" : "Create Account"}
                </Button>
              </form>
              {message && (
                <div className="text-center text-green-600 font-semibold mt-2">{message}</div>
              )}

              {/* Divider */}
              <div className="relative my-6">
                <div className="absolute inset-0 flex items-center">
                  <span className="w-full border-t border-muted-foreground/20" />
                </div>
                <div className="relative flex justify-center text-sm">
                  <span className="bg-white px-3 text-muted-foreground rounded-full shadow">or continue with</span>
                </div>
              </div>

              {/* Google OAuth */}
              <div className="flex justify-center">
                <GoogleLogin
                  onSuccess={credentialResponse => {
                    // TODO: Send credentialResponse.credential to your backend for verification
                    console.log('Google login success:', credentialResponse);
                  }}
                  onError={() => {
                    console.log('Google login failed');
                  }}
                  width="100%"
                />
              </div>

              {/* Auth Switch */}
              <div className="text-center mt-6">
                <p className="text-muted-foreground text-base">
                  {isLogin ? "Don't have an account?" : "Already have an account?"}
                  {" "}
                  <Link
                    to={isLogin ? "/signup" : "/login"}
                    className="text-primary hover:text-primary-dark font-semibold transition-colors"
                  >
                    {isLogin ? "Sign up here" : "Sign in here"}
                  </Link>
                </p>
              </div>

              {isLogin && (
                <div className="text-center mt-2">
                  <Link
                    to="/forgot-password"
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    Forgot your password?
                  </Link>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Back to Home */}
          <div className="text-center mt-6">
            <Link
              to="/"
              className="text-muted-foreground hover:text-foreground transition-colors font-medium"
            >
              ← Back to Home
            </Link>
          </div>
        </div>
      </div>
    </PageLayout>
  );
}

export function Login() {
  return <Auth mode="login" />;
}

export function Signup() {
  return <Auth mode="signup" />;
}