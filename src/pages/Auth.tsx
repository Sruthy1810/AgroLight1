import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Checkbox } from "@/components/ui/checkbox";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Sprout, Sun, Leaf } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";

const Auth = () => {
  const navigate = useNavigate();
  const [language, setLanguage] = useState("en");
  const [activeTab, setActiveTab] = useState("signin");
  const [signInData, setSignInData] = useState({ email: "", password: "", remember: false });
  const [signUpData, setSignUpData] = useState({ 
    name: "", 
    email: "", 
    password: "", 
    confirmPassword: "",
    terms: false 
  });
  const [forgotEmail, setForgotEmail] = useState("");

  const translations = {
    en: {
      signIn: "Sign In",
      signUp: "Sign Up",
      forgotPassword: "Forgot Password",
      email: "Email",
      password: "Password",
      name: "Full Name",
      confirmPassword: "Confirm Password",
      rememberMe: "Remember me",
      noAccount: "Don't have an account?",
      haveAccount: "Already have an account?",
      resetLink: "Send Reset Link",
      backToSignIn: "Back to Sign In",
      terms: "I agree to Terms & Conditions",
      createAccount: "Create Account",
      welcome: "Welcome to AgroLight",
      subtitle: "Smart lighting control for indoor agriculture",
      emailSent: "Reset link sent to your email",
    },
    ta: {
      signIn: "உள்நுழைய",
      signUp: "பதிவு செய்ய",
      forgotPassword: "கடவுச்சொல் மறந்துவிட்டதா",
      email: "மின்னஞ்சல்",
      password: "கடவுச்சொல்",
      name: "முழு பெயர்",
      confirmPassword: "கடவுச்சொல்லை உறுதிப்படுத்தவும்",
      rememberMe: "என்னை நினைவில் வைத்திரு",
      noAccount: "கணக்கு இல்லையா?",
      haveAccount: "ஏற்கனவே கணக்கு உள்ளதா?",
      resetLink: "மீட்டமை இணைப்பை அனுப்பு",
      backToSignIn: "உள்நுழைவுக்கு திரும்பு",
      terms: "விதிமுறைகளை ஏற்கிறேன்",
      createAccount: "கணக்கை உருவாக்கு",
      welcome: "அக்ரோலைட்டிற்கு வரவேற்கிறோம்",
      subtitle: "உட்புற விவசாயத்திற்கான ஸ்மார்ட் லைட்டிங்",
      emailSent: "உங்கள் மின்னஞ்சலுக்கு இணைப்பு அனுப்பப்பட்டது",
    },
    hi: {
      signIn: "साइन इन करें",
      signUp: "साइन अप करें",
      forgotPassword: "पासवर्ड भूल गए",
      email: "ईमेल",
      password: "पासवर्ड",
      name: "पूरा नाम",
      confirmPassword: "पासवर्ड की पुष्टि करें",
      rememberMe: "मुझे याद रखें",
      noAccount: "खाता नहीं है?",
      haveAccount: "पहले से खाता है?",
      resetLink: "रीसेट लिंक भेजें",
      backToSignIn: "साइन इन पर वापस",
      terms: "नियम और शर्तें स्वीकार करता हूं",
      createAccount: "खाता बनाएं",
      welcome: "एग्रोलाइट में आपका स्वागत है",
      subtitle: "इनडोर कृषि के लिए स्मार्ट लाइटिंग",
      emailSent: "रीसेट लिंक आपके ईमेल पर भेजा गया",
    },
    ml: {
      signIn: "സൈൻ ഇൻ",
      signUp: "സൈൻ അപ്പ്",
      forgotPassword: "പാസ്വേഡ് മറന്നുപോയി",
      email: "ഇമെയിൽ",
      password: "പാസ്വേഡ്",
      name: "മുഴുവൻ പേര്",
      confirmPassword: "പാസ്വേഡ് സ്ഥിരീകരിക്കുക",
      rememberMe: "എന്നെ ഓർക്കുക",
      noAccount: "അക്കൗണ്ട് ഇല്ലേ?",
      haveAccount: "ഇതിനകം അക്കൗണ്ട് ഉണ്ടോ?",
      resetLink: "റീസെറ്റ് ലിങ്ക് അയയ്ക്കുക",
      backToSignIn: "സൈൻ ഇനിലേക്ക് മടങ്ങുക",
      terms: "നിബന്ധനകൾ അംഗീകരിക്കുന്നു",
      createAccount: "അക്കൗണ്ട് സൃഷ്ടിക്കുക",
      welcome: "അഗ്രോലൈറ്റിലേക്ക് സ്വാഗതം",
      subtitle: "ഇൻഡോർ കൃഷിക്കുള്ള സ്മാർട്ട് ലൈറ്റിംഗ്",
      emailSent: "നിങ്ങളുടെ ഇമെയിലിലേക്ക് ലിങ്ക് അയച്ചു",
    },
  };

  const t = translations[language as keyof typeof translations];

  const handleSignIn = (e: React.FormEvent) => {
    e.preventDefault();
    if (!signInData.email || !signInData.password) {
      toast.error("Please fill in all fields");
      return;
    }
    toast.success("Signed in successfully!");
    navigate("/dashboard");
  };

  const handleSignUp = (e: React.FormEvent) => {
    e.preventDefault();
    if (!signUpData.name || !signUpData.email || !signUpData.password || !signUpData.confirmPassword) {
      toast.error("Please fill in all fields");
      return;
    }
    if (signUpData.password !== signUpData.confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }
    if (signUpData.password.length < 8) {
      toast.error("Password must be at least 8 characters");
      return;
    }
    if (!signUpData.terms) {
      toast.error("Please accept Terms & Conditions");
      return;
    }
    toast.success("Account created successfully!");
    navigate("/dashboard");
  };

  const handleForgotPassword = (e: React.FormEvent) => {
    e.preventDefault();
    if (!forgotEmail) {
      toast.error("Please enter your email");
      return;
    }
    toast.success(t.emailSent);
    setActiveTab("signin");
  };

  return (
    <div className="min-h-screen gradient-earth flex items-center justify-center p-4">
      <div className="w-full max-w-6xl grid lg:grid-cols-2 gap-8 items-center">
        {/* Left side - Branding */}
        <div className="hidden lg:flex flex-col items-center justify-center text-center space-y-6 p-8">
          <div className="relative">
            <div className="absolute inset-0 gradient-sunrise rounded-full blur-3xl opacity-30"></div>
            <div className="relative bg-card p-8 rounded-full shadow-smooth">
              <Sprout className="w-24 h-24 text-primary" />
            </div>
          </div>
          <div className="space-y-4">
            <h1 className="text-5xl font-bold text-primary">{t.welcome}</h1>
            <p className="text-xl text-muted-foreground max-w-md">{t.subtitle}</p>
            <div className="flex justify-center gap-6 pt-4">
              <div className="flex items-center gap-2">
                <Sun className="w-8 h-8 text-secondary" />
                <span className="text-sm font-medium">Multi-Spectrum</span>
              </div>
              <div className="flex items-center gap-2">
                <Leaf className="w-8 h-8 text-primary" />
                <span className="text-sm font-medium">IoT Control</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right side - Auth forms */}
        <Card className="w-full shadow-smooth gradient-card border-border/50">
          <CardHeader className="space-y-4">
            <div className="flex justify-between items-center">
              <div className="lg:hidden flex items-center gap-2">
                <Sprout className="w-8 h-8 text-primary" />
                <span className="text-xl font-bold text-primary">AgroLight</span>
              </div>
              <Select value={language} onValueChange={setLanguage}>
                <SelectTrigger className="w-32">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="en">🌍 English</SelectItem>
                  <SelectItem value="ta">தமிழ்</SelectItem>
                  <SelectItem value="hi">हिंदी</SelectItem>
                  <SelectItem value="ml">മലയാളം</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardHeader>

          <CardContent>
            <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="signin">{t.signIn}</TabsTrigger>
                <TabsTrigger value="signup">{t.signUp}</TabsTrigger>
                <TabsTrigger value="forgot">{t.forgotPassword}</TabsTrigger>
              </TabsList>

              {/* Sign In Tab */}
              <TabsContent value="signin" className="space-y-4">
                <form onSubmit={handleSignIn} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="signin-email">{t.email}</Label>
                    <Input
                      id="signin-email"
                      type="email"
                      placeholder="farmer@example.com"
                      value={signInData.email}
                      onChange={(e) => setSignInData({ ...signInData, email: e.target.value })}
                      className="h-12 text-base"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="signin-password">{t.password}</Label>
                    <Input
                      id="signin-password"
                      type="password"
                      value={signInData.password}
                      onChange={(e) => setSignInData({ ...signInData, password: e.target.value })}
                      className="h-12 text-base"
                    />
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="remember"
                      checked={signInData.remember}
                      onCheckedChange={(checked) => 
                        setSignInData({ ...signInData, remember: checked as boolean })
                      }
                    />
                    <label htmlFor="remember" className="text-sm cursor-pointer">
                      {t.rememberMe}
                    </label>
                  </div>
                  <Button type="submit" className="w-full h-12 text-base" size="lg">
                    {t.signIn}
                  </Button>
                  <p className="text-center text-sm text-muted-foreground">
                    {t.noAccount}{" "}
                    <button
                      type="button"
                      onClick={() => setActiveTab("signup")}
                      className="text-primary font-medium hover:underline"
                    >
                      {t.signUp}
                    </button>
                  </p>
                </form>
              </TabsContent>

              {/* Sign Up Tab */}
              <TabsContent value="signup" className="space-y-4">
                <form onSubmit={handleSignUp} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="signup-name">{t.name}</Label>
                    <Input
                      id="signup-name"
                      type="text"
                      placeholder="John Farmer"
                      value={signUpData.name}
                      onChange={(e) => setSignUpData({ ...signUpData, name: e.target.value })}
                      className="h-12 text-base"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="signup-email">{t.email}</Label>
                    <Input
                      id="signup-email"
                      type="email"
                      placeholder="farmer@example.com"
                      value={signUpData.email}
                      onChange={(e) => setSignUpData({ ...signUpData, email: e.target.value })}
                      className="h-12 text-base"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="signup-password">{t.password}</Label>
                    <Input
                      id="signup-password"
                      type="password"
                      value={signUpData.password}
                      onChange={(e) => setSignUpData({ ...signUpData, password: e.target.value })}
                      className="h-12 text-base"
                    />
                    <p className="text-xs text-muted-foreground">Minimum 8 characters</p>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="signup-confirm">{t.confirmPassword}</Label>
                    <Input
                      id="signup-confirm"
                      type="password"
                      value={signUpData.confirmPassword}
                      onChange={(e) => setSignUpData({ ...signUpData, confirmPassword: e.target.value })}
                      className="h-12 text-base"
                    />
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="terms"
                      checked={signUpData.terms}
                      onCheckedChange={(checked) => 
                        setSignUpData({ ...signUpData, terms: checked as boolean })
                      }
                    />
                    <label htmlFor="terms" className="text-sm cursor-pointer">
                      {t.terms}
                    </label>
                  </div>
                  <Button type="submit" className="w-full h-12 text-base" size="lg">
                    {t.createAccount}
                  </Button>
                  <p className="text-center text-sm text-muted-foreground">
                    {t.haveAccount}{" "}
                    <button
                      type="button"
                      onClick={() => setActiveTab("signin")}
                      className="text-primary font-medium hover:underline"
                    >
                      {t.signIn}
                    </button>
                  </p>
                </form>
              </TabsContent>

              {/* Forgot Password Tab */}
              <TabsContent value="forgot" className="space-y-4">
                <CardDescription className="text-center">
                  Enter your email to receive a password reset link
                </CardDescription>
                <form onSubmit={handleForgotPassword} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="forgot-email">{t.email}</Label>
                    <Input
                      id="forgot-email"
                      type="email"
                      placeholder="farmer@example.com"
                      value={forgotEmail}
                      onChange={(e) => setForgotEmail(e.target.value)}
                      className="h-12 text-base"
                    />
                  </div>
                  <Button type="submit" className="w-full h-12 text-base" size="lg">
                    {t.resetLink}
                  </Button>
                  <p className="text-center text-sm text-muted-foreground">
                    <button
                      type="button"
                      onClick={() => setActiveTab("signin")}
                      className="text-primary font-medium hover:underline"
                    >
                      {t.backToSignIn}
                    </button>
                  </p>
                </form>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Auth;
