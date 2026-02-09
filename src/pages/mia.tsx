import { Button } from "@/components/ui2/button2";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui2/card2";
import { Badge } from "@/components/ui2/badge2";
import { CheckCircle, Star, TrendingUp, Users, Shield, Zap, Heart, Target, BarChart3, Calendar, Award, ArrowRight } from "lucide-react";
import jewelryHero from "@/assets/jewelry-hero.jpg";
const Mia = () => {
  return <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-white/95 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-hero rounded-full flex items-center justify-center">
                <Star className="w-4 h-4 text-white" />
              </div>
              <span className="text-xl font-bold text-gradient">Mia Jewelry</span>
            </div>
            <nav className="hidden md:flex items-center space-x-8">
              <a href="#overview" className="text-muted-foreground hover:text-primary transition-colors">Overview</a>
              <a href="#features" className="text-muted-foreground hover:text-primary transition-colors">Features</a>
              <a href="#pricing" className="text-muted-foreground hover:text-primary transition-colors">Pricing</a>
              <a
  href="https://wa.me/918779219493?text=Hi%20Team!%20I%27m%20interested%20in%20the%20Mia%20Jewelry%20Optimization%20Plan"
  target="_blank"
  rel="noopener noreferrer"
>
<Button
    variant="default"
    className="bg-[#6A0DAD] hover:bg-[#5A0D9D] text-white shadow-luxury transition-all duration-200"
  >
    Get Started
  </Button>
</a>

            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative py-20 lg:py-32 bg-gradient-luxury overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-luxury-purple/5 to-luxury-purple-light/10"></div>
        <div className="container mx-auto px-6 relative">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <Badge className="bg-luxury-purple/10 text-luxury-purple border-luxury-purple/20">
                  6-Month Optimisation Roadmap
                </Badge>
                <h1 className="text-4xl lg:text-6xl font-bold">
                  <span className="text-gradient">Mia Jewelry</span>
                  <br />
                  <span className="text-foreground">6-Month Optimization Roadmap</span>
                </h1>
                <p className="text-xl text-muted-foreground max-w-lg">
                  UI/UX, CRO, Trust, and Data-Driven Personalization for Luxury Jewelry Shoppers
                </p>
              </div>
              <div className="flex flex-wrap gap-4">
              <a
  href="https://wa.me/918779219493?text=Hi%20Team!%20I%20want%20to%20begin%20the%20Mia%20Jewelry%206-month%20Optimization%20Roadmap"
  target="_blank"
  rel="noopener noreferrer"
>
<Button
  size="lg"
  className="bg-[#6A0DAD] hover:bg-[#5A0D9D] text-white shadow-luxury transition-all duration-200"
>
  Start Optimization
  <ArrowRight className="w-4 h-4 ml-2" />
</Button>

</a>

              </div>
            </div>
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-hero opacity-20 rounded-3xl blur-3xl"></div>
              <img src={jewelryHero} alt="Luxury Jewelry Collection" className="relative rounded-2xl shadow-hero w-full h-auto" />
            </div>
          </div>
        </div>
      </section>

      {/* Executive Summary Section */}
      <section id="overview" className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">Executive Summary</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Problem → Solution → Process
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="p-8 border-destructive/20 bg-destructive/5">
              <CardHeader className="text-center pb-6">
                <div className="w-16 h-16 bg-destructive/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <TrendingUp className="w-8 h-8 text-destructive" />
                </div>
                <CardTitle className="text-destructive">The Problem</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground text-center">
                  PDPs underperform due to lack of trust, personalization, and engagement
                </p>
                <ul className="space-y-2">
                  <li className="flex items-center text-sm">
                    <div className="w-2 h-2 bg-destructive rounded-full mr-3"></div>
                    Low conversion rates
                  </li>
                  <li className="flex items-center text-sm">
                    <div className="w-2 h-2 bg-destructive rounded-full mr-3"></div>
                    Poor trust indicators
                  </li>
                  <li className="flex items-center text-sm">
                    <div className="w-2 h-2 bg-destructive rounded-full mr-3"></div>
                    Lack of personalization
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="p-8 border-primary/20 bg-primary/5">
              <CardHeader className="text-center pb-6">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Target className="w-8 h-8 text-primary" />
                </div>
                <CardTitle className="text-primary">The Solution</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground text-center">
                6-month optimization plan: fixes before high-impact initiatives
                </p>
                <ul className="space-y-2">
                  <li className="flex items-center text-sm">
                    <CheckCircle className="w-4 h-4 text-primary mr-3" />
                    Month 1: Audit & Foundation
                  </li>
                  <li className="flex items-center text-sm">
                    <CheckCircle className="w-4 h-4 text-primary mr-3" />
                    Months 2-6: 10 Core Initiatives
                  </li>
                  <li className="flex items-center text-sm">
                    <CheckCircle className="w-4 h-4 text-primary mr-3" />
                    A/B Testing & Optimization
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="p-8 border-luxury-purple/20 bg-luxury-purple/5">
              <CardHeader className="text-center pb-6">
                <div className="w-16 h-16 bg-luxury-purple/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <BarChart3 className="w-8 h-8 text-luxury-purple" />
                </div>
                <CardTitle className="text-luxury-purple">The Process</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground text-center">
                  Data-driven approach with continuous testing and refinement
                </p>
                <ul className="space-y-2">
                  <li className="flex items-center text-sm">
                    <CheckCircle className="w-4 h-4 text-luxury-purple mr-3" />
                    Comprehensive UX audit
                  </li>
                  <li className="flex items-center text-sm">
                    <CheckCircle className="w-4 h-4 text-luxury-purple mr-3" />
                    Monthly performance tracking
                  </li>
                  <li className="flex items-center text-sm">
                    <CheckCircle className="w-4 h-4 text-luxury-purple mr-3" />
                    Monthly optimization reviews
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Month 1 - Audit & Sanity Optimization */}
      <section id="features" className="py-20 bg-gradient-luxury">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <Badge className="bg-primary/10 text-primary border-primary/20 mb-4">
              Month 1: Audit & Sanity Optimization
            </Badge>
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">Foundation & Data Gathering</h2>
            <p className="text-xl text-muted-foreground">
              Comprehensive audit and quick-win optimizations to establish baseline
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="shadow-card hover:shadow-luxury transition-all duration-300">
              <CardHeader className="text-center">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <BarChart3 className="w-6 h-6 text-primary" />
                </div>
                <CardTitle className="text-lg">Comprehensive Audit</CardTitle>
                <CardDescription>PDP & Checkout analysis</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <ul className="text-sm space-y-2">
                  <li>• UI/UX assessment</li>
                  <li>• CRO opportunity mapping</li>
                  <li>• Performance metrics review</li>
                  <li>• Mobile experience audit</li>
                </ul>
                <div className="pt-4 border-t">
                  <p className="text-sm font-medium text-primary">Focus: Discovery</p>
                </div>
              </CardContent>
            </Card>

            <Card className="shadow-card hover:shadow-luxury transition-all duration-300">
              <CardHeader className="text-center">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Zap className="w-6 h-6 text-primary" />
                </div>
                <CardTitle className="text-lg">Quick Wins</CardTitle>
                <CardDescription>Immediate improvements</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <ul className="text-sm space-y-2">
                  <li>• Sticky cart implementation</li>
                  <li>• Trust badges display</li>
                  <li>• Layout clarity fixes</li>
                  <li>• Mobile responsiveness</li>
                </ul>
                <div className="pt-4 border-t">
                  <p className="text-sm font-medium text-primary">Target: +8% conversion</p>
                </div>
              </CardContent>
            </Card>

            <Card className="shadow-card hover:shadow-luxury transition-all duration-300">
              <CardHeader className="text-center">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Target className="w-6 h-6 text-primary" />
                </div>
                <CardTitle className="text-lg">Initiative Planning</CardTitle>
                <CardDescription>Roadmap definition</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <ul className="text-sm space-y-2">
                  <li>• Define core 10 initiatives</li>
                  <li>• Prioritization framework</li>
                  <li>• Timeline finalization</li>
                  <li>• Resource allocation</li>
                </ul>
                <div className="pt-4 border-t">
                  <p className="text-sm font-medium text-primary">Output: 5-month plan</p>
                </div>
              </CardContent>
            </Card>

            <Card className="shadow-card hover:shadow-luxury transition-all duration-300">
              <CardHeader className="text-center">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <BarChart3 className="w-6 h-6 text-primary" />
                </div>
                <CardTitle className="text-lg">Analytics Setup</CardTitle>
                <CardDescription>Tracking infrastructure</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <ul className="text-sm space-y-2">
                  <li>• Baseline metrics dashboard</li>
                  <li>• Event tracking setup</li>
                  <li>• Heatmap integration</li>
                  <li>• A/B testing framework</li>
                </ul>
                <div className="pt-4 border-t">
                  <p className="text-sm font-medium text-primary">Deliverable: Metrics hub</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Months 2-6 High-Impact Initiatives */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <Badge className="bg-luxury-purple/10 text-luxury-purple border-luxury-purple/20 mb-4">
              Months 2-6: High-Impact Initiatives
            </Badge>
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">
    10 Strategic Initiatives Across 5 Months
  </h2>
  <p className="text-xl text-muted-foreground mb-6">
    2 major initiatives per month
  </p>

  <div className="bg-primary/5 p-1 text-center">
    <p className="text-sm font-medium text-primary">
      📋 Note: Core initiatives and final roadmap will be defined post Month 1 audit
    </p>
  </div>
</div>

          {/* Month 2 */}
          <div className="mb-16">
            <div className="text-center mb-8">
              <h3 className="text-2xl font-bold text-primary mb-2">Month 2: Trust & Social Proof</h3>
              <p className="text-muted-foreground">Building credibility and customer confidence</p>
            </div>
            <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
              <Card className="shadow-card hover:shadow-luxury transition-all duration-300">
                <CardHeader className="text-center">
                  <div className="w-12 h-12 bg-luxury-purple/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Users className="w-6 h-6 text-luxury-purple" />
                  </div>
                  <CardTitle className="text-lg">Social Proof Revamp</CardTitle>
                  <CardDescription>UGC & reviews integration</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <ul className="text-sm space-y-2">
                    <li>• Video/photo review display</li>
                    <li>• Customer testimonial gallery</li>
                    <li>• Rating prominence boost</li>
                    <li>• Review analytics</li>
                  </ul>
                  <div className="pt-4 border-t">
                    <p className="text-sm font-medium text-luxury-purple">Target: +20% trust score</p>
                    <p className="text-xs text-muted-foreground mt-1">A/B Test: Control vs. Enhanced</p>
                  </div>
                </CardContent>
              </Card>

              <Card className="shadow-card hover:shadow-luxury transition-all duration-300">
                <CardHeader className="text-center">
                  <div className="w-12 h-12 bg-luxury-purple/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Shield className="w-6 h-6 text-luxury-purple" />
                  </div>
                  <CardTitle className="text-lg">Trust Layer Upgrades</CardTitle>
                  <CardDescription>Security & confidence signals</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <ul className="text-sm space-y-2">
                    <li>• Authenticity certificates</li>
                    <li>• Secure checkout badges</li>
                    <li>• Return policy highlight</li>
                    <li>• Warranty & guarantee info</li>
                  </ul>
                  <div className="pt-4 border-t">
                    <p className="text-sm font-medium text-luxury-purple">Target: +15% confidence</p>
                    <p className="text-xs text-muted-foreground mt-1">A/B Test: Badge placement</p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Month 3 */}
          <div className="mb-16">
            <div className="text-center mb-8">
              <h3 className="text-2xl font-bold text-primary mb-2">Month 3: Engagement & AR Experience</h3>
              <p className="text-muted-foreground">Interactive features to boost conversion</p>
            </div>
            <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
              <Card className="shadow-card hover:shadow-luxury transition-all duration-300">
                <CardHeader className="text-center">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Heart className="w-6 h-6 text-primary" />
                  </div>
                  <CardTitle className="text-lg">Smart Bundles</CardTitle>
                  <CardDescription>Cross-sell optimization</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <ul className="text-sm space-y-2">
                    <li>• Complementary item suggestions</li>
                    <li>• Bundle discount offers</li>
                    <li>• Jewelry set recommendations</li>
                    <li>• Dynamic pricing logic</li>
                  </ul>
                  <div className="pt-4 border-t">
                    <p className="text-sm font-medium text-primary">Target: +25% AOV</p>
                    <p className="text-xs text-muted-foreground mt-1">A/B Test: Bundle vs. No bundle</p>
                  </div>
                </CardContent>
              </Card>

              <Card className="shadow-card hover:shadow-luxury transition-all duration-300">
                <CardHeader className="text-center">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Target className="w-6 h-6 text-primary" />
                  </div>
                  <CardTitle className="text-lg">AR Try-On CTA</CardTitle>
                  <CardDescription>Virtual jewelry experience</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <ul className="text-sm space-y-2">
                    <li>• AR try-on integration</li>
                    <li>• Virtual fitting room</li>
                    <li>• 360° product views</li>
                    <li>• Size guide enhancement</li>
                  </ul>
                  <div className="pt-4 border-t">
                    <p className="text-sm font-medium text-primary">Target: +30% interaction</p>
                    <p className="text-xs text-muted-foreground mt-1">A/B Test: AR vs. Standard</p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Month 4 */}
          <div className="mb-16">
            <div className="text-center mb-8">
              <h3 className="text-2xl font-bold text-primary mb-2">Month 4: Recovery & Basic Personalization</h3>
              <p className="text-muted-foreground">Cart recovery and initial AI recommendations</p>
            </div>
            <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
              <Card className="shadow-card hover:shadow-luxury transition-all duration-300">
                <CardHeader className="text-center">
                  <div className="w-12 h-12 bg-luxury-purple/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Zap className="w-6 h-6 text-luxury-purple" />
                  </div>
                  <CardTitle className="text-lg">Exit-Intent Recovery</CardTitle>
                  <CardDescription>Cart abandonment solution</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <ul className="text-sm space-y-2">
                    <li>• Smart exit detection</li>
                    <li>• Personalized discount offers</li>
                    <li>• Email capture optimization</li>
                    <li>• Follow-up automation</li>
                  </ul>
                  <div className="pt-4 border-t">
                    <p className="text-sm font-medium text-luxury-purple">Target: +18% retention</p>
                    <p className="text-xs text-muted-foreground mt-1">A/B Test: Offer variations</p>
                  </div>
                </CardContent>
              </Card>

              <Card className="shadow-card hover:shadow-luxury transition-all duration-300">
                <CardHeader className="text-center">
                  <div className="w-12 h-12 bg-luxury-purple/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Star className="w-6 h-6 text-luxury-purple" />
                  </div>
                  <CardTitle className="text-lg">Basic AI Recommendations</CardTitle>
                  <CardDescription>Product suggestion engine</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <ul className="text-sm space-y-2">
                    <li>• Similar item suggestions</li>
                    <li>• Category-based recommendations</li>
                    <li>• Trending jewelry highlights</li>
                    <li>• "Complete the look" section</li>
                  </ul>
                  <div className="pt-4 border-t">
                    <p className="text-sm font-medium text-luxury-purple">Target: +12% discovery</p>
                    <p className="text-xs text-muted-foreground mt-1">A/B Test: AI vs. Manual</p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Month 5 */}
          <div className="mb-16">
            <div className="text-center mb-8">
              <h3 className="text-2xl font-bold text-primary mb-2">Month 5: Dynamic Engagement & Optimization</h3>
              <p className="text-muted-foreground">Smart badges and engagement boosters</p>
            </div>
            <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
              <Card className="shadow-card hover:shadow-luxury transition-all duration-300">
                <CardHeader className="text-center">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Award className="w-6 h-6 text-primary" />
                  </div>
                  <CardTitle className="text-lg">Dynamic Badges System</CardTitle>
                  <CardDescription>Smart notification framework</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <ul className="text-sm space-y-2">
                    <li>• Limited stock alerts</li>
                    <li>• Best seller badges</li>
                    <li>• New arrival markers</li>
                    <li>• Trending now indicators</li>
                  </ul>
                  <div className="pt-4 border-t">
                    <p className="text-sm font-medium text-primary">Target: +10% urgency</p>
                    <p className="text-xs text-muted-foreground mt-1">A/B Test: Badge types</p>
                  </div>
                </CardContent>
              </Card>

              <Card className="shadow-card hover:shadow-luxury transition-all duration-300">
                <CardHeader className="text-center">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Star className="w-6 h-6 text-primary" />
                  </div>
                  <CardTitle className="text-lg">UGC & Influencer Content</CardTitle>
                  <CardDescription>Social validation boost</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <ul className="text-sm space-y-2">
                    <li>• Customer photo galleries</li>
                    <li>• Influencer partnerships</li>
                    <li>• Social media integration</li>
                    <li>• Styling inspiration sections</li>
                  </ul>
                  <div className="pt-4 border-t">
                    <p className="text-sm font-medium text-primary">Target: +22% engagement</p>
                    <p className="text-xs text-muted-foreground mt-1">A/B Test: Content placement</p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Month 6 */}
          <div>
            <div className="text-center mb-8">
              <h3 className="text-2xl font-bold text-primary mb-2">Month 6: Advanced Personalization</h3>
              <p className="text-muted-foreground">Behavior-based recommendations and retention</p>
            </div>
            <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
              <Card className="shadow-card hover:shadow-luxury transition-all duration-300">
                <CardHeader className="text-center">
                  <div className="w-12 h-12 bg-luxury-purple/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Target className="w-6 h-6 text-luxury-purple" />
                  </div>
                  <CardTitle className="text-lg">Behavior-Based Recommendations</CardTitle>
                  <CardDescription>Advanced AI personalization</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <ul className="text-sm space-y-2">
                    <li>• Browsing history analysis</li>
                    <li>• Purchase pattern matching</li>
                    <li>• Style preference learning</li>
                    <li>• Dynamic homepage personalization</li>
                  </ul>
                  <div className="pt-4 border-t">
                    <p className="text-sm font-medium text-luxury-purple">Target: +28% relevance</p>
                    <p className="text-xs text-muted-foreground mt-1">A/B Test: Personalized vs. Generic</p>
                  </div>
                </CardContent>
              </Card>

              <Card className="shadow-card hover:shadow-luxury transition-all duration-300">
                <CardHeader className="text-center">
                  <div className="w-12 h-12 bg-luxury-purple/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Heart className="w-6 h-6 text-luxury-purple" />
                  </div>
                  <CardTitle className="text-lg">Wishlist Reminders</CardTitle>
                  <CardDescription>Retention optimization</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <ul className="text-sm space-y-2">
                    <li>• Price drop notifications</li>
                    <li>• Back-in-stock alerts</li>
                    <li>• Special occasion reminders</li>
                    <li>• Personalized email campaigns</li>
                  </ul>
                  <div className="pt-4 border-t">
                    <p className="text-sm font-medium text-luxury-purple">Target: +16% return rate</p>
                    <p className="text-xs text-muted-foreground mt-1">A/B Test: Timing & frequency</p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Testing & Analytics Framework */}
      <section className="py-20 bg-gradient-luxury">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <Badge className="bg-primary/10 text-primary border-primary/20 mb-4">
              Month 3 Onward
            </Badge>
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">Testing & Analytics Framework</h2>
            <p className="text-xl text-muted-foreground">
              Structured A/B testing process with continuous optimization
            </p>
          </div>

          {/* Testing Loop Visual */}
          <div className="max-w-5xl mx-auto mb-16">
            <div className="grid md:grid-cols-4 gap-6">
              <Card className="text-center shadow-card bg-white relative">
                <div className="absolute -right-3 top-1/2 transform -translate-y-1/2 hidden md:block">
                  <ArrowRight className="w-6 h-6 text-primary" />
                </div>
                <CardHeader>
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Target className="w-8 h-8 text-primary" />
                  </div>
                  <CardTitle>Plan</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    Define hypothesis, success metrics, and test variants
                  </p>
                </CardContent>
              </Card>

              <Card className="text-center shadow-card bg-white relative">
                <div className="absolute -right-3 top-1/2 transform -translate-y-1/2 hidden md:block">
                  <ArrowRight className="w-6 h-6 text-primary" />
                </div>
                <CardHeader>
                  <div className="w-16 h-16 bg-luxury-purple/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Zap className="w-8 h-8 text-luxury-purple" />
                  </div>
                  <CardTitle>Test</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                  Run split tests comparing control vs. variant
                  </p>
                </CardContent>
              </Card>

              <Card className="text-center shadow-card bg-white relative">
                <div className="absolute -right-3 top-1/2 transform -translate-y-1/2 hidden md:block">
                  <ArrowRight className="w-6 h-6 text-primary" />
                </div>
                <CardHeader>
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <BarChart3 className="w-8 h-8 text-primary" />
                  </div>
                  <CardTitle>Measure</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    Analyze data, conversion rates, and user behavior
                  </p>
                </CardContent>
              </Card>

              <Card className="text-center shadow-card bg-white">
                <CardHeader>
                  <div className="w-16 h-16 bg-luxury-purple/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <TrendingUp className="w-8 h-8 text-luxury-purple" />
                  </div>
                  <CardTitle>Refine</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    Iterate based on insights and scale winning variants
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Tools Section */}
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="text-center shadow-card">
              <CardHeader>
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <BarChart3 className="w-8 h-8 text-primary" />
                </div>
                <CardTitle>Analytics Suite</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">
                  Google Analytics, Hotjar heatmaps, and Salesforce integration
                </p>
                <div className="flex flex-wrap gap-2 justify-center">
                  <Badge variant="outline">GA4</Badge>
                  <Badge variant="outline">Hotjar</Badge>
                  <Badge variant="outline">Salesforce</Badge>
                </div>
              </CardContent>
            </Card>

            <Card className="text-center shadow-card">
              <CardHeader>
                <div className="w-16 h-16 bg-luxury-purple/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Target className="w-8 h-8 text-luxury-purple" />
                </div>
                <CardTitle>A/B Testing Platform</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">
                  Multivariate testing with statistical significance tracking
                </p>
                <div className="flex flex-wrap gap-2 justify-center">
                  <Badge variant="outline">VWO</Badge>
                  <Badge variant="outline">Optimizely</Badge>
                </div>
              </CardContent>
            </Card>

            <Card className="text-center shadow-card">
              <CardHeader>
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Calendar className="w-8 h-8 text-primary" />
                </div>
                <CardTitle>Monthly Reviews</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">
                  Performance tracking dashboards with automated reporting
                </p>
                <div className="flex flex-wrap gap-2 justify-center">
                  <Badge variant="outline">Biweekly</Badge>
                  <Badge variant="outline">Monthly</Badge>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Month 6 Testing & Refinement Phase */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <Badge className="bg-primary/10 text-primary border-primary/20 mb-4">
              Month 6: Final Testing & Refinement
            </Badge>
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">Comprehensive Testing Phase</h2>
            <p className="text-xl text-muted-foreground">
              Analysis, optimization, and next-phase planning
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="shadow-card">
              <CardHeader className="text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <BarChart3 className="w-8 h-8 text-primary" />
                </div>
                <CardTitle>Deep Analysis</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <ul className="text-sm space-y-2">
                  <li className="flex items-start">
                    <CheckCircle className="w-4 h-4 text-primary mr-2 mt-0.5" />
                    <span>A/B test results compilation</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="w-4 h-4 text-primary mr-2 mt-0.5" />
                    <span>Conversion funnel analysis</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="w-4 h-4 text-primary mr-2 mt-0.5" />
                    <span>User behavior patterns</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="w-4 h-4 text-primary mr-2 mt-0.5" />
                    <span>ROI assessment per initiative</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="w-4 h-4 text-primary mr-2 mt-0.5" />
                    <span>Heatmap insights review</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="shadow-card">
              <CardHeader className="text-center">
                <div className="w-16 h-16 bg-luxury-purple/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <TrendingUp className="w-8 h-8 text-luxury-purple" />
                </div>
                <CardTitle>Optimization</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <ul className="text-sm space-y-2">
                  <li className="flex items-start">
                    <CheckCircle className="w-4 h-4 text-luxury-purple mr-2 mt-0.5" />
                    <span>Fine-tune winning variants</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="w-4 h-4 text-luxury-purple mr-2 mt-0.5" />
                    <span>Remove underperforming elements</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="w-4 h-4 text-luxury-purple mr-2 mt-0.5" />
                    <span>Mobile experience polish</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="w-4 h-4 text-luxury-purple mr-2 mt-0.5" />
                    <span>Performance optimization</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="w-4 h-4 text-luxury-purple mr-2 mt-0.5" />
                    <span>Personalization refinement</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="shadow-card">
              <CardHeader className="text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Target className="w-8 h-8 text-primary" />
                </div>
                <CardTitle>Next Phase Planning</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <ul className="text-sm space-y-2">
                  <li className="flex items-start">
                    <CheckCircle className="w-4 h-4 text-primary mr-2 mt-0.5" />
                    <span>Strategic recommendations</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="w-4 h-4 text-primary mr-2 mt-0.5" />
                    <span>Advanced feature roadmap</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="w-4 h-4 text-primary mr-2 mt-0.5" />
                    <span>Scalability assessment</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="w-4 h-4 text-primary mr-2 mt-0.5" />
                    <span>Resource planning</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="w-4 h-4 text-primary mr-2 mt-0.5" />
                    <span>Q1 2026 optimization plan</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>

          {/* Results Dashboard Preview */}
          {/* <div className="mt-16 max-w-4xl mx-auto">
            <Card className="shadow-luxury">
              <CardHeader className="text-center">
                <CardTitle className="text-2xl">Expected Results Dashboard</CardTitle>
                <CardDescription>Cumulative performance improvements</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-4 gap-6 text-center">
                  <div className="space-y-2">
                    <div className="text-3xl font-bold text-primary">+45%</div>
                    <p className="text-sm text-muted-foreground">Conversion Rate</p>
                  </div>
                  <div className="space-y-2">
                    <div className="text-3xl font-bold text-luxury-purple">+35%</div>
                    <p className="text-sm text-muted-foreground">Average Order Value</p>
                  </div>
                  <div className="space-y-2">
                    <div className="text-3xl font-bold text-primary">+60%</div>
                    <p className="text-sm text-muted-foreground">Customer Trust</p>
                  </div>
                  <div className="space-y-2">
                    <div className="text-3xl font-bold text-luxury-purple">+28%</div>
                    <p className="text-sm text-muted-foreground">Return Rate</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div> */}
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-20 bg-gradient-luxury">
  <div className="container mx-auto px-6">
    <div className="text-center mb-16">
      <h2 className="text-3xl lg:text-4xl font-bold mb-4">Pricing & Deliverables</h2>
      <p className="text-xl text-muted-foreground">
        Structured 6-month engagement with clear value delivery
      </p>
    </div>

    <div className="max-w-4xl mx-auto">
      <Card className="shadow-luxury border-primary/20">
        <CardHeader className="text-center pb-8">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <Star className="w-8 h-8 text-primary" />
            <CardTitle className="text-3xl">₹2,50,000 / month</CardTitle>
            <Star className="w-8 h-8 text-primary" />
          </div>
          <CardDescription className="text-lg">
            + 18% GST | 6-Month Engagement
          </CardDescription>
        </CardHeader>

        <CardContent className="space-y-8">
          <div>
            <h3 className="font-semibold text-lg mb-4 text-center">What's Included</h3>

            {/* Center-aligned checklist grid */}
            <div className="flex justify-center">
              <div className="grid md:grid-cols-2 gap-6 max-w-3xl">
                <div className="space-y-3">
                  {/* 1 */}
                  <div className="flex items-center">
                    <CheckCircle className="w-5 h-5 text-primary mr-3" />
                    <div>
                      <p className="font-medium">2 High-Impact Initiatives per Month</p>
                      <p className="text-sm text-muted-foreground">Strategy, design & iteration</p>
                    </div>
                  </div>

                  {/* 2 */}
                  <div className="flex items-center">
                    <CheckCircle className="w-5 h-5 text-primary mr-3" />
                    <div>
                      <p className="font-medium">Ad-to- LP Personalization Offering</p>
                      <p className="text-sm text-muted-foreground">Up to 10 Ad personalisation over 6 months</p>
                    </div>
                  </div>

                  {/* 3 */}
                  <div className="flex items-center">
                    <CheckCircle className="w-5 h-5 text-primary mr-3" />
                    <div>
                      <p className="font-medium">A/B Testing Framework</p>
                      <p className="text-sm text-muted-foreground">End-to-end experimentation setup</p>
                    </div>
                  </div>

                  {/* 4 */}
                  <div className="flex items-center">
                    <CheckCircle className="w-5 h-5 text-primary mr-3" />
                    <div>
                      <p className="font-medium">Analytics & Insights Dashboard</p>
                      <p className="text-sm text-muted-foreground">Centralized view of tests, wins, and growth KPIs</p>
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  {/* 5 */}
                  <div className="flex items-center">
                    <CheckCircle className="w-5 h-5 text-primary mr-3" />
                    <div>
                      <p className="font-medium">Ongoing Optimization</p>
                      <p className="text-sm text-muted-foreground">~20 hrs/month of data-driven iteration</p>
                    </div>
                  </div>

                  {/* 6 */}
                  <div className="flex items-center">
                    <CheckCircle className="w-5 h-5 text-primary mr-3" />
                    <div>
                      <p className="font-medium">Performance Tracking & Strategy Reviews</p>
                      <p className="text-sm text-muted-foreground">Weekly dashboards + monthly planning sessions</p>
                    </div>
                  </div>

                  {/* 7 */}
                  <div className="flex items-center">
                    <CheckCircle className="w-5 h-5 text-primary mr-3" />
                    <div>
                      <p className="font-medium">UI/UX Support</p>
                      <p className="text-sm text-muted-foreground">Continuous visual & interaction improvements</p>
                    </div>
                  </div>

                  {/* 8 */}
                  <div className="flex items-center">
                    <CheckCircle className="w-5 h-5 text-primary mr-3" />
                    <div>
                      <p className="font-medium">CRO Consulting — Bi-Weekly</p>
                      <p className="text-sm text-muted-foreground">Hands-on guidance from CRO experts</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-primary/5 border border-primary/20 rounded-lg p-6 text-center">
            <p className="text-sm font-medium text-primary">
              📋 Note: Core initiatives and final roadmap will be defined post Month 1 audit
            </p>
          </div>

          <div className="text-center pt-4">
          <a
  href="https://wa.me/918779219493?text=Hi%20Team!%20I%27d%20like%20to%20approve%20and%20begin%20the%20optimization%20plan%20for%20Mia%20Jewelry"
  target="_blank"
  rel="noopener noreferrer"
>
<Button
    size="lg"
    className="bg-[#6A0DAD] hover:bg-[#5A0D9D] text-white shadow-luxury transition-all duration-200"
  >
    Approve & Begin Optimization
    <ArrowRight className="w-4 h-4 ml-2" />
  </Button>
</a>

          </div>
        </CardContent>
      </Card>
    </div>
  </div>
</section>

      {/* Footer CTA */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6 text-center">
          {/* <h2 className="text-3xl lg:text-4xl font-bold mb-6">
            Shall we prioritize the first initiatives or begin the audit phase?
          </h2>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Let's transform Mia Jewelry's PDPs with data-driven personalization and optimization
          </p> */}
          {/* <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-gradient-cta hover:opacity-90 shadow-luxury">
              Start Month 1 Audit
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
            <Button variant="outline" size="lg">
              Discuss Priorities
            </Button>
          </div> */}
          
          {/* Contact Info */}
          <div className="mt-12 pt-8 border-t border-border">
            <p className="text-muted-foreground">
              Questions? Reach out at{" "}
              <a href="mailto:neeraj.joshi@pushstart.in" className="text-primary hover:underline">neeraj.joshi@pushstart.in</a>
            </p>
          </div>
        </div>
      </section>
    </div>;
};
export default Mia;