import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Check, Zap, Building2, CreditCard, Loader2, FileText, ArrowRight, ShieldCheck } from 'lucide-react';
import { Button } from '@/components/ui/button';
import api from '@/api/axios';

const pricingPlans = [
  {
    name: 'Free',
    price: '$0',
    description: 'Perfect for students and recent graduates.',
    icon: Zap,
    features: [
      '1 AI Portfolio Generation',
      'Basic Resume Parsing',
      'Standard Themes (3)',
      'Community Support',
      'PortfoliX AI Watermark'
    ],
    buttonText: 'Current Plan',
    buttonVariant: 'outline',
    highlight: false,
    planId: 'free'
  },
  {
    name: 'Pro',
    price: '$12',
    period: '/month',
    description: 'For professionals wanting to stand out.',
    icon: ShieldCheck,
    features: [
      'Unlimited AI Generations',
      'Premium 3D Portfolio Access',
      'All AI Theme Presets (15+)',
      'Custom Domain Connection',
      'Advanced RAG Chatbot',
      'No Watermark',
      'Priority Email Support'
    ],
    buttonText: 'Upgrade to Pro',
    buttonVariant: 'default',
    highlight: true,
    planId: 'pro'
  },
  {
    name: 'Enterprise',
    price: '$49',
    period: '/month',
    description: 'For recruiting agencies & bootcamps.',
    icon: Building2,
    features: [
      'Everything in Pro',
      'Manage up to 50 Portfolios',
      'Custom Branding / Whitelabel',
      'API Access',
      'Dedicated Account Manager',
      'SSO Integration'
    ],
    buttonText: 'Contact Sales',
    buttonVariant: 'outline',
    highlight: false,
    planId: 'enterprise'
  }
];

export function PricingPage() {
  const [isProcessing, setIsProcessing] = useState<string | null>(null);
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'yearly'>('monthly');
  const [activePlan, setActivePlan] = useState('free');
  const [invoices, setInvoices] = useState<any[]>([]);

  useEffect(() => {
    const fetchBillingData = async () => {
      try {
        const subRes = await api.get('/payments/subscription');
        if (subRes.data?.data?.subscription?.plan) {
          setActivePlan(subRes.data.data.subscription.plan);
        }
        const invRes = await api.get('/payments/invoices');
        if (invRes.data?.data?.invoices) {
          setInvoices(invRes.data.data.invoices);
        }
      } catch (error) {
        console.error('Failed to load billing data', error);
      }
    };
    fetchBillingData();
  }, []);

  const handleCheckout = async (planId: string, provider: 'stripe' | 'razorpay') => {
    if (planId === 'free') return;
    setIsProcessing(planId);
    
    try {
      // Simulate backend checkout URL generation
      await new Promise(resolve => setTimeout(resolve, 1500)); // Network latency simulation
      
      // Simulate successful payment webhook and update local state
      await api.post('/payments/webhook/simulate', { plan: planId, provider });
      setActivePlan(planId);
      
      const invRes = await api.get('/payments/invoices');
      if (invRes.data?.data?.invoices) {
        setInvoices(invRes.data.data.invoices);
      }
      
      alert(`Payment via ${provider === 'stripe' ? 'Stripe' : 'Razorpay'} successful! Upgraded to ${planId.toUpperCase()} plan.`);
    } catch (error) {
      console.error('Checkout failed', error);
      alert('Checkout failed. Please try again.');
    } finally {
      setIsProcessing(null);
    }
  };

  return (
    <div className="space-y-12 pb-20">
      
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl font-extrabold tracking-tight"
        >
          Simple, transparent pricing
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-lg text-muted-foreground"
        >
          No hidden fees. Upgrade at any time to unlock premium AI tools and 3D templates.
        </motion.p>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="flex items-center justify-center mt-8 inline-flex bg-card border border-border p-1 rounded-xl"
        >
          <button 
            onClick={() => setBillingCycle('monthly')}
            className={`px-6 py-2 rounded-lg text-sm font-medium transition-all ${billingCycle === 'monthly' ? 'bg-indigo-500 text-white shadow-md' : 'text-muted-foreground hover:text-foreground'}`}
          >
            Monthly
          </button>
          <button 
            onClick={() => setBillingCycle('yearly')}
            className={`px-6 py-2 rounded-lg text-sm font-medium transition-all flex items-center gap-2 ${billingCycle === 'yearly' ? 'bg-indigo-500 text-white shadow-md' : 'text-muted-foreground hover:text-foreground'}`}
          >
            Yearly <span className="bg-emerald-500/20 text-emerald-400 text-[10px] px-2 py-0.5 rounded-full">Save 20%</span>
          </button>
        </motion.div>
      </div>

      {/* Pricing Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto px-4">
        {pricingPlans.map((plan, index) => (
          <motion.div
            key={plan.name}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 + (index * 0.1) }}
            className={`relative rounded-3xl p-8 border ${
              plan.highlight 
                ? 'border-indigo-500 bg-indigo-500/5 shadow-[0_0_30px_rgba(99,102,241,0.15)] transform md:-translate-y-4' 
                : 'border-border/50 bg-card/40'
            } flex flex-col backdrop-blur-md`}
          >
            {plan.highlight && (
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 px-4 py-1 bg-indigo-500 text-white text-xs font-bold uppercase tracking-wider rounded-full shadow-lg">
                Most Popular
              </div>
            )}
            
            <div className="mb-8">
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-6 ${
                plan.highlight ? 'bg-indigo-500 text-white shadow-lg shadow-indigo-500/30' : 'bg-muted text-foreground'
              }`}>
                <plan.icon className="size-6" />
              </div>
              <h3 className="text-xl font-bold mb-2">{plan.name}</h3>
              <p className="text-sm text-muted-foreground min-h-[40px]">{plan.description}</p>
              <div className="mt-6 flex items-baseline">
                <span className="text-4xl font-extrabold tracking-tight">
                  {billingCycle === 'yearly' && plan.price !== '$0' ? `$${parseInt(plan.price.replace('$', '')) * 0.8}` : plan.price}
                </span>
                {plan.period && <span className="text-muted-foreground ml-1">{plan.period}</span>}
              </div>
            </div>

            <div className="space-y-4 mb-8 flex-1">
              {plan.features.map((feature, i) => (
                <div key={i} className="flex items-start gap-3">
                  <Check className={`size-5 shrink-0 ${plan.highlight ? 'text-indigo-400' : 'text-muted-foreground'}`} />
                  <span className="text-sm text-foreground/80 leading-tight">{feature}</span>
                </div>
              ))}
            </div>

            {/* Checkout Buttons */}
            {activePlan === plan.planId ? (
              <Button disabled className="w-full bg-emerald-500/10 text-emerald-500 hover:bg-emerald-500/10 border border-emerald-500/20">
                <Check className="size-4 mr-2" /> Active Plan
              </Button>
            ) : (
              <div className="space-y-3 mt-auto">
                {plan.price !== '$0' ? (
                  <>
                    <Button 
                      className={`w-full ${plan.highlight ? 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-lg shadow-indigo-600/20' : ''}`}
                      variant={plan.buttonVariant as any}
                      onClick={() => handleCheckout(plan.planId, 'stripe')}
                      disabled={isProcessing !== null}
                    >
                      {isProcessing === plan.planId ? <Loader2 className="size-4 animate-spin mr-2" /> : <CreditCard className="size-4 mr-2" />}
                      Pay with Stripe
                    </Button>
                    
                    <Button 
                      className={`w-full bg-blue-600 hover:bg-blue-700 text-white shadow-lg shadow-blue-600/20`}
                      onClick={() => handleCheckout(plan.planId, 'razorpay')}
                      disabled={isProcessing !== null}
                    >
                      {isProcessing === plan.planId ? <Loader2 className="size-4 animate-spin mr-2" /> : <CreditCard className="size-4 mr-2" />}
                      Pay with Razorpay
                    </Button>
                  </>
                ) : (
                  <Button variant="outline" className="w-full" disabled>
                    {plan.buttonText}
                  </Button>
                )}
              </div>
            )}
          </motion.div>
        ))}
      </div>

      {/* Invoice History Section */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="max-w-4xl mx-auto px-4 mt-16"
      >
        <div className="glass-card rounded-3xl p-8 border border-border/50">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-xl font-bold flex items-center gap-2"><FileText className="size-5 text-indigo-400" /> Billing History</h2>
              <p className="text-sm text-muted-foreground mt-1">Download past invoices and receipts.</p>
            </div>
            <Button variant="outline" size="sm">Manage Payment Methods</Button>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-muted/30 text-muted-foreground uppercase text-xs">
                <tr>
                  <th className="px-6 py-4 font-medium rounded-tl-xl">Invoice ID</th>
                  <th className="px-6 py-4 font-medium">Date</th>
                  <th className="px-6 py-4 font-medium">Amount</th>
                  <th className="px-6 py-4 font-medium">Status</th>
                  <th className="px-6 py-4 font-medium text-right rounded-tr-xl">Download</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/30">
                {invoices.map((inv) => (
                  <tr key={inv.id} className="hover:bg-muted/10 transition-colors group">
                    <td className="px-6 py-4 font-medium text-foreground">{inv.id}</td>
                    <td className="px-6 py-4 text-muted-foreground">{new Date(inv.date).toLocaleDateString()}</td>
                    <td className="px-6 py-4 font-medium">${inv.amount}.00</td>
                    <td className="px-6 py-4">
                      <span className="px-2 py-1 bg-emerald-500/10 text-emerald-400 text-xs font-bold rounded-md flex items-center w-fit gap-1">
                        <Check className="size-3" /> {inv.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <Button variant="ghost" size="sm" className="text-indigo-400 opacity-0 group-hover:opacity-100 transition-opacity">
                        PDF <ArrowRight className="size-3 ml-1" />
                      </Button>
                    </td>
                  </tr>
                ))}
                {invoices.length === 0 && (
                  <tr>
                    <td colSpan={5} className="px-6 py-12 text-center text-muted-foreground">
                      No billing history found. Invoices will appear here once you upgrade your plan.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </motion.div>

    </div>
  );
}
