"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Check, Lock } from "lucide-react";
import Button from "@/components/ui/Button";
import ErrorState from "@/components/ui/ErrorState";
import PageHeader from "@/components/ui/PageHeader";
import { Skeleton } from "@/components/ui/Skeleton";
import { getErrorMessage } from "@/lib/api";
import { useToast } from "@/context/ToastContext";

interface TemplateVisual {
  id: string;
  name: string;
  tier: "Free" | "Pro" | "Premium";
  tierKey: "free" | "pro" | "premium";
  color: string;
  description: string;
  features: string[];
}

const TEMPLATE_META: TemplateVisual[] = [
  {
    id: "classic",
    name: "Classic Emerald",
    tier: "Free",
    tierKey: "free",
    color: "from-emerald-500 to-green-600",
    description: "A traditional layout with a clear table and green accents.",
    features: ["Tax breakdown", "Bordered item table", "Included in every plan"],
  },
  {
    id: "modern",
    name: "Modern Indigo",
    tier: "Pro",
    tierKey: "pro",
    color: "from-indigo-600 to-violet-600",
    description: "A bold indigo header with clean, modern type.",
    features: ["Colour header banner", "Sans-serif type", "Pro and Premium plans"],
  },
  {
    id: "minimal",
    name: "Enterprise Slate",
    tier: "Premium",
    tierKey: "premium",
    color: "from-slate-800 to-slate-950",
    description: "Black, white and precise. The numbers do the talking.",
    features: ["Monochrome, monospaced type", "Compact item rows", "Premium plan"],
  },
];

function TemplatesSkeleton() {
  return (
    <div className="max-w-6xl mx-auto space-y-8" role="status" aria-label="Loading templates">
      <div className="space-y-3">
        <Skeleton className="h-8 w-44 rounded-lg" />
        <Skeleton className="h-4 w-80 max-w-full rounded-md" />
      </div>
      <div className="grid md:grid-cols-3 gap-6">
        {Array.from({ length: 3 }).map((_, i) => (
          <div key={i} className="bg-white rounded-2xl border-2 border-gray-200 shadow-sm overflow-hidden">
            <div className="p-6 space-y-4">
              <div className="flex items-center justify-between">
                <Skeleton className="h-6 w-20 rounded-full" />
                <Skeleton className="h-5 w-14 rounded-full" />
              </div>
              <Skeleton className="h-40 w-full rounded-xl" />
              <Skeleton className="h-5 w-36 rounded-lg" />
              <Skeleton className="h-3 w-full rounded-md" />
              <Skeleton className="h-3 w-full rounded-md" />
              <Skeleton className="h-3 w-2/3 rounded-md" />
            </div>
            <div className="p-4 bg-gray-50/80 border-t border-gray-100">
              <Skeleton className="h-9 w-full rounded-lg" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function TemplatesPage() {
  const router = useRouter();
  const { toast, confirmModal } = useToast();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [currentTemplate, setCurrentTemplate] = useState("classic");
  const [userPlanKey, setUserPlanKey] = useState<string>("free");
  const [allowedTemplates, setAllowedTemplates] = useState<string[]>(["classic"]);
  const [savingTemplate, setSavingTemplate] = useState<string | null>(null);

  const load = async () => {
    setLoading(true);
    setError(false);
    try {
      const { api } = await import("@/lib/api");
      const [settingsRes, subRes] = await Promise.all([
        api.getSettings(),
        api.getSubscription(),
      ]);
      if (settingsRes.success) {
        setCurrentTemplate(settingsRes.data.templateId || "classic");
      }
      if (subRes.success && subRes.data) {
        const planKey = subRes.data.subscription?.planKey || subRes.data.plan?.key || "free";
        setUserPlanKey(planKey);
        if (subRes.data.plan?.limits?.templatesAllowed) {
          setAllowedTemplates(subRes.data.plan.limits.templatesAllowed);
        } else if (planKey === "premium") {
          setAllowedTemplates(["classic", "modern", "minimal"]);
        } else if (planKey === "pro") {
          setAllowedTemplates(["classic", "modern"]);
        } else {
          setAllowedTemplates(["classic"]);
        }
      }
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const t = setTimeout(load, 0);
    return () => clearTimeout(t);
  }, []);

  const isTemplateUnlocked = (tpl: TemplateVisual) => {
    if (allowedTemplates.includes(tpl.id)) return true;
    if (tpl.tierKey === "free") return true;
    if (tpl.tierKey === "pro") return userPlanKey === "pro" || userPlanKey === "premium";
    if (tpl.tierKey === "premium") return userPlanKey === "premium";
    return false;
  };

  const handleSelect = async (tpl: TemplateVisual) => {
    const unlocked = isTemplateUnlocked(tpl);

    if (!unlocked) {
      const ok = await confirmModal({
        title: `Unlock ${tpl.name}`,
        message: `The "${tpl.name}" template is part of the ${tpl.tier} plan. Do you want to see the plans?`,
        confirmText: `Upgrade to ${tpl.tier}`,
        cancelText: "Maybe Later",
        variant: "primary",
      });

      if (ok) {
        router.push("/dashboard/billing");
      }
      return;
    }

    if (currentTemplate === tpl.id) {
      toast.info(`"${tpl.name}" is already your active template.`);
      return;
    }

    setSavingTemplate(tpl.id);
    try {
      const { api } = await import("@/lib/api");
      await api.updateSettings({ templateId: tpl.id });
      setCurrentTemplate(tpl.id);
      toast.success(`Active invoice template set to "${tpl.name}"!`);
    } catch (err) {
      toast.error(getErrorMessage(err, "Failed to update template"));
    } finally {
      setSavingTemplate(null);
    }
  };

  if (loading) return <TemplatesSkeleton />;
  if (error) {
    return (
      <div className="max-w-6xl mx-auto min-h-[50vh] flex items-center justify-center">
        <ErrorState
          title="Couldn't load your templates"
          description="We ran into a problem connecting. Please try again."
          onRetry={load}
        />
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <PageHeader
        title="Templates"
        description="The one you pick is used for every PDF, email attachment and preview"
      />

      {/* Templates Grid */}
      <div className="grid md:grid-cols-3 gap-6">
        {TEMPLATE_META.map((tpl) => {
          const isSelected = currentTemplate === tpl.id;
          const unlocked = isTemplateUnlocked(tpl);
          const busy = savingTemplate === tpl.id;

          return (
            <div
              key={tpl.id}
              className={`group relative flex flex-col justify-between bg-white rounded-2xl border-2 transition-all duration-300 shadow-card overflow-hidden ${
                isSelected
                  ? "border-emerald-600"
                  : unlocked
                  ? "border-gray-200 hover:border-gray-400"
                  : "border-gray-200 hover:border-gray-400"
              }`}
            >
              {/* Top Banner & Status Badge */}
              <div className="p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <span
                    className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-slate-100 text-slate-700`}
                  >
                    {tpl.tier}
                  </span>

                  {isSelected ? (
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-green-700 bg-green-50 px-2.5 py-1 rounded-full border border-green-200">
                      <Check className="w-3.5 h-3.5 text-green-600" aria-hidden="true" /> Active
                    </span>
                  ) : !unlocked ? (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-slate-600">
                      <Lock className="w-3 h-3 text-slate-500" aria-hidden="true" /> Locked
                    </span>
                  ) : (
                    <span className="text-xs font-medium text-gray-500 group-hover:text-gray-900">
                      Available
                    </span>
                  )}
                </div>

                {/* Miniature Visual Mockup */}
                <div className="relative rounded-xl border border-gray-200 bg-white p-4 shadow-inner overflow-hidden">
                  <div className={`h-8 w-full rounded-md bg-gradient-to-r ${tpl.color} mb-3 flex items-center px-3 justify-between text-[9px] font-bold text-white shadow-sm`}>
                    <span>INVOICE</span>
                    <span>#INV-001</span>
                  </div>

                  <div className="space-y-1.5 text-[8px] text-gray-500">
                    <div className="flex justify-between border-b border-gray-100 pb-1 font-semibold text-gray-700">
                      <span>Description</span>
                      <span>Amount</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Website Development</span>
                      <span className="font-semibold text-gray-900">$1,000.00</span>
                    </div>
                    <div className="flex justify-between">
                      <span>GST (10%)</span>
                      <span>$100.00</span>
                    </div>
                  </div>

                  <div className="mt-3 pt-1.5 border-t border-gray-200 flex justify-between items-center text-[10px] font-extrabold text-gray-900">
                    <span>Total</span>
                    <span className={`text-[11px] font-black ${
                      tpl.id === "classic"
                        ? "text-emerald-600"
                        : tpl.id === "modern"
                        ? "text-indigo-600"
                        : "text-slate-900"
                    }`}>
                      $1,100.00
                    </span>
                  </div>

                  {!unlocked && (
                    <div className="absolute inset-0 bg-slate-950/50 backdrop-blur-[2px] flex flex-col items-center justify-center text-white gap-1.5 p-4 text-center">
                      <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center">
                        <Lock className="w-4 h-4 text-white" aria-hidden="true" />
                      </div>
                      <p className="text-xs font-bold">Upgrade to {tpl.tier}</p>
                    </div>
                  )}
                </div>

                {/* Template Info */}
                <div>
                  <h3 className="text-lg font-bold text-gray-900 group-hover:text-green-600 transition-colors">
                    {tpl.name}
                  </h3>
                  <p className="text-xs text-gray-500 mt-1 leading-relaxed">{tpl.description}</p>
                </div>

                {/* Feature Pills */}
                <div className="space-y-1 pt-1">
                  {tpl.features.map((feat, i) => (
                    <div key={i} className="flex items-center gap-2 text-xs text-gray-600">
                      <div className={`w-1.5 h-1.5 rounded-full ${isSelected ? "bg-green-600" : "bg-gray-400"}`} />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bottom Action Footer */}
              <div className="p-4 bg-gray-50/80 border-t border-gray-100">
                {isSelected ? (
                  <span className="w-full inline-flex justify-center text-xs font-bold text-green-700 items-center gap-1.5 py-2">
                    <Check className="w-4 h-4 text-green-600" aria-hidden="true" /> Currently Selected
                  </span>
                ) : unlocked ? (
                  <Button
                    size="md"
                    variant="outline"
                    className="w-full justify-center"
                    onClick={() => handleSelect(tpl)}
                    loading={busy}
                    loadingText={`Activating ${tpl.name}...`}
                  >
                    Select Template
                  </Button>
                ) : (
                  <Button
                    size="md"
                    className="w-full justify-center"
                    onClick={() => handleSelect(tpl)}
                  >
                    Upgrade to {tpl.tier}
                  </Button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
