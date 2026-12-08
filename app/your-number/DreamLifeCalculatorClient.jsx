"use client";

import { PrecisionKey, PrecisionPublicHeader } from "@/components/PrecisionPublicHeader";
import YourNumberConsole from "./YourNumberConsole";
import Link from "next/link";
import Image from "next/image";
import { ATN_LOGO, ATN_LOGO_WIDTH, ATN_LOGO_HEIGHT } from "@/config/brand";
import { useEffect, useId, useMemo, useRef, useState } from "react";
import {
  Car,
  CheckCircle2,
  ChevronDown,
  Gem,
  GraduationCap,
  HandHeart,
  Heart,
  Home,
  Lightbulb,
  PartyPopper,
  PawPrint,
  PiggyBank,
  Plus,
  Share2,
  ShoppingBag,
  Smartphone,
  Sparkles,
  Trash2,
  Utensils,
  WalletCards,
  Zap,
} from "lucide-react";
import { arc as d3Arc, easeCubicOut, interpolate, pie, select } from "d3";
import {
  calculateHECS as calcHelp,
  calculateMedicare as calcMedicare,
  calculateTaxATO as calcTax,
  grossFromNet,
  grossFromNetSimple as grossSimple,
  SUPER_RATE,
  TAX_YEAR,
} from "@/lib/tax";
import styles from "./DreamLifeCalculator.module.css";

const COLOURS = {
  blue: "#0068D8",
  purple: "#7A3CFF",
  mint: "#08D8B8",
  yellow: "#F8D018",
  pink: "#F84878",
  orange: "#FF6B2C",
};

const formatCurrency = (value) =>
  new Intl.NumberFormat("en-AU", {
    style: "currency",
    currency: "AUD",
    maximumFractionDigits: 0,
  }).format(Number.isFinite(value) ? value : 0);

const formatInputNumber = (value) => {
  const number = Number.parseFloat(value);
  if (Number.isNaN(number) || value === "" || value === 0) return "";
  return new Intl.NumberFormat("en-AU", { maximumFractionDigits: 2 }).format(number);
};

const FREQUENCIES = [
  { value: "weekly", label: "Weekly", multiplier: 52 },
  { value: "fortnightly", label: "Fortnightly", multiplier: 26 },
  { value: "monthly", label: "Monthly", multiplier: 12 },
  { value: "quarterly", label: "Quarterly", multiplier: 4 },
  { value: "yearly", label: "Yearly", multiplier: 1 },
];

const DISPLAY_FREQUENCIES = [
  { value: "weekly", label: "Weekly", divisor: 52 },
  { value: "monthly", label: "Monthly", divisor: 12 },
  { value: "yearly", label: "Yearly", divisor: 1 },
];

const frequencyToYear = (amount, frequency) =>
  (Number.parseFloat(amount) || 0) *
  (FREQUENCIES.find((option) => option.value === frequency)?.multiplier || 1);

const yearToDisplay = (yearly, frequency) =>
  yearly / (DISPLAY_FREQUENCIES.find((option) => option.value === frequency)?.divisor || 1);

const frequencyShort = (frequency) =>
  frequency === "weekly" ? "wk" : frequency === "monthly" ? "mo" : "yr";

let itemSequence = 0;
const nextItemId = () => `item-${++itemSequence}`;

const CATEGORY_DEFINITIONS = [
  {
    id: "housing",
    icon: "Home",
    label: "Housing",
    color: COLOURS.purple,
    prompts: [
      "Will you rent or buy, and in which suburb?",
      "Include contents or home insurance.",
      "Budget for maintenance, repairs or body corporate.",
      "Remember water, rates and utilities.",
    ],
    defaults: [
      { name: "Rent / mortgage", amount: 500, frequency: "weekly" },
      { name: "Contents insurance", amount: 30, frequency: "monthly" },
    ],
  },
  {
    id: "transport",
    icon: "Car",
    label: "Transport",
    color: COLOURS.blue,
    prompts: [
      "Include repayments, registration, insurance and servicing.",
      "Fuel might be $60–100 each week.",
      "Could public transport, cycling or rideshare replace a car?",
      "Remember tolls, parking and roadside assistance.",
    ],
    defaults: [
      { name: "Car repayment", amount: 400, frequency: "monthly" },
      { name: "Fuel", amount: 60, frequency: "weekly" },
      { name: "Registration and insurance", amount: 1_800, frequency: "yearly" },
    ],
  },
  {
    id: "food",
    icon: "Utensils",
    label: "Food & drink",
    color: COLOURS.mint,
    prompts: [
      "Groceries might be $80–150 each week.",
      "What does eating out realistically look like?",
      "A daily barista coffee can exceed $1,300 each year.",
      "Remember delivery, alcohol, snacks and meal kits.",
    ],
    defaults: [
      { name: "Groceries", amount: 120, frequency: "weekly" },
      { name: "Eating out", amount: 60, frequency: "weekly" },
      { name: "Coffee", amount: 25, frequency: "weekly" },
    ],
  },
  {
    id: "health",
    icon: "Heart",
    label: "Health & fitness",
    color: COLOURS.pink,
    prompts: [
      "Will you pay for private health insurance?",
      "What kind of gym or sport membership suits you?",
      "Include dental, optical and physio costs.",
      "Remember mental health and regular prescriptions.",
    ],
    defaults: [
      { name: "Health insurance", amount: 120, frequency: "monthly" },
      { name: "Gym membership", amount: 30, frequency: "weekly" },
    ],
  },
  {
    id: "tech",
    icon: "Smartphone",
    label: "Tech & subscriptions",
    color: COLOURS.blue,
    prompts: [
      "Include your phone plan and internet.",
      "List streaming, music, gaming and software subscriptions.",
      "Do you replace your devices regularly?",
      "Check for subscriptions you would not actually keep.",
    ],
    defaults: [
      { name: "Phone plan", amount: 50, frequency: "monthly" },
      { name: "Internet", amount: 80, frequency: "monthly" },
      { name: "Streaming", amount: 40, frequency: "monthly" },
    ],
  },
  {
    id: "personal",
    icon: "ShoppingBag",
    label: "Personal & appearance",
    color: COLOURS.purple,
    prompts: [
      "How often do you buy clothing?",
      "Include haircuts, skincare and grooming.",
      "Would quality purchases replace frequent cheap ones?",
      "Remember laundry and dry cleaning.",
    ],
    defaults: [
      { name: "Clothing", amount: 150, frequency: "monthly" },
      { name: "Haircuts", amount: 50, frequency: "monthly" },
    ],
  },
  {
    id: "education",
    icon: "GraduationCap",
    label: "Education & growth",
    color: COLOURS.yellow,
    prompts: [
      "Include courses, certifications and workshops.",
      "Remember books and learning subscriptions.",
      "Would coaching or mentoring matter to you?",
      "Include professional memberships.",
    ],
    defaults: [{ name: "Books and courses", amount: 50, frequency: "monthly" }],
  },
  {
    id: "social",
    icon: "PartyPopper",
    label: "Social & fun",
    color: COLOURS.pink,
    prompts: [
      "Include events, festivals, concerts and drinks.",
      "What do your hobbies cost?",
      "Remember date nights and activities.",
      "Add realistic holidays and weekend trips.",
    ],
    defaults: [
      { name: "Going out and social", amount: 80, frequency: "weekly" },
      { name: "Holidays and travel", amount: 5_000, frequency: "yearly" },
    ],
  },
  {
    id: "toys",
    icon: "Gem",
    label: "Toys & big wants",
    color: COLOURS.orange,
    prompts: [
      "Motorbike, boat, camera, gaming rig or something else?",
      "Enter a total price and a realistic payoff period.",
      "Include fuel, insurance, maintenance or storage.",
      "Would renting or sharing make more sense?",
    ],
    defaults: [],
  },
  {
    id: "pets",
    icon: "PawPrint",
    label: "Pets",
    color: COLOURS.yellow,
    prompts: [
      "Include food, vet costs and registration.",
      "Would you pay for pet insurance?",
      "Remember grooming, boarding and training.",
      "Could your housing choice support the pet you want?",
    ],
    defaults: [],
  },
  {
    id: "giving",
    icon: "HandHeart",
    label: "Giving & gifts",
    color: COLOURS.blue,
    prompts: [
      "Include birthdays and Christmas.",
      "Would you regularly support a charity or cause?",
      "Remember weddings and major celebrations.",
      "Do you want capacity to help family or friends?",
    ],
    defaults: [{ name: "Gifts", amount: 1_200, frequency: "yearly" }],
  },
  {
    id: "savings",
    icon: "PiggyBank",
    label: "Savings & investing",
    color: COLOURS.mint,
    prompts: [
      "Build an emergency fund before treating savings as optional.",
      "Include investing, super top-ups or other long-term goals.",
      "Are you saving for a home deposit?",
      "Pay your future self first, not last.",
    ],
    defaults: [
      { name: "Savings", amount: 200, frequency: "monthly" },
      { name: "Investing", amount: 100, frequency: "monthly" },
    ],
  },
  {
    id: "bills",
    icon: "Zap",
    label: "Bills & admin",
    color: COLOURS.orange,
    prompts: [
      "Include electricity, gas and water.",
      "Remember accounting or tax-return fees.",
      "Add council rates or strata if they apply.",
      "Leave room for the boring costs that still happen.",
    ],
    defaults: [
      { name: "Electricity", amount: 350, frequency: "quarterly" },
      { name: "Gas", amount: 200, frequency: "quarterly" },
    ],
  },
];

const ICONS = {
  Car,
  Gem,
  GraduationCap,
  HandHeart,
  Heart,
  Home,
  PartyPopper,
  PawPrint,
  PiggyBank,
  ShoppingBag,
  Smartphone,
  Utensils,
  Zap,
};

const STORAGE_KEY = "dreamlife_v2";

const saveState = (data) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {}
};

const loadState = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
};

const buildDefaults = () =>
  CATEGORY_DEFINITIONS.map((category) => ({
    ...category,
    expanded: category.id === "housing",
    items: category.defaults.map((item) => ({
      id: nextItemId(),
      name: item.name,
      amount: item.amount,
      freq: item.frequency,
      isBigTicket: false,
      totalPrice: 0,
      years: 5,
    })),
  }));

const normaliseSavedCategories = (savedCategories) =>
  savedCategories.map((savedCategory) => {
    const canonical = CATEGORY_DEFINITIONS.find((category) => category.id === savedCategory.id);
    if (!canonical) return savedCategory;
    return {
      ...savedCategory,
      icon: canonical.icon,
      color: canonical.color,
      prompts: canonical.prompts,
    };
  });

function useAnimatedNumber(target, duration = 420) {
  const [display, setDisplay] = useState(target);
  const previous = useRef(target);
  const frame = useRef(null);

  useEffect(() => {
    const from = previous.current;
    const to = target;
    if (from === to) return undefined;

    const started = performance.now();
    const step = (now) => {
      const progress = Math.min((now - started) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(from + (to - from) * eased);
      if (progress < 1) frame.current = requestAnimationFrame(step);
    };

    frame.current = requestAnimationFrame(step);
    previous.current = to;
    return () => frame.current && cancelAnimationFrame(frame.current);
  }, [duration, target]);

  return display;
}

function AnimatedCurrency({ value, className = "", suffix = "" }) {
  const animated = useAnimatedNumber(value);
  return (
    <span className={className}>
      {formatCurrency(Math.round(animated))}
      {suffix ? <small>{suffix}</small> : null}
    </span>
  );
}

function SegmentedControl({ options, value, onChange, label }) {
  return (
    <div className={styles.segmentGroup} aria-label={label} role="group">
      {options.map((option) => (
        <button
          className={`${styles.segmentButton} ${value === option.value ? styles.segmentButtonActive : ""}`}
          key={option.value}
          onClick={() => onChange(option.value)}
          type="button"
          aria-pressed={value === option.value}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}

function CalculatorDialog({ id, title, icon: Icon, onClose, children }) {
  const ref = useRef(null);
  useEffect(() => {
    const dialog = ref.current;
    const trigger = document.activeElement;
    dialog.showModal();
    return () => { if (dialog.open) dialog.close(); trigger?.focus(); };
  }, []);

  return <dialog ref={ref} className={styles.calculatorDialog} aria-labelledby={id}
    onCancel={(event) => { event.preventDefault(); onClose(); }}
    onClick={(event) => { if (event.target === ref.current) onClose(); }}>
    <div className={styles.precisionHousing}>
      <span className={styles.shellFace} aria-hidden="true" />
      <header className={`${styles.housingHead} ${styles.light}`}>
        <span className={styles.dialogIconWell}><Icon aria-hidden="true" /></span><h2 id={id}>{title}</h2>
        <span className={styles.stripes} aria-hidden="true"><i /><i /><i /><i /></span>
        <PrecisionKey iconOnly icon="close" label="Close" className={styles.dialogKey} onClick={onClose} />
      </header>
      <div className={styles.precisionInsert}>{children}</div>
    </div>
  </dialog>;
}

function Tip({ prompts, name }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  return <>
    <button className={styles.tipButton} type="button" aria-label={`Show ideas for ${name}`} aria-haspopup="dialog"
      onClick={() => setOpen(true)}><Lightbulb size={14} /></button>
    {open && <CalculatorDialog id={id} title={`Ideas for ${name}`} icon={Lightbulb} onClose={() => setOpen(false)}>
      <ul className={styles.tipList}>{prompts.map((prompt) => <li key={prompt}>{prompt}</li>)}</ul>
    </CalculatorDialog>}
  </>;
}

function CurrencyInput({ value, onChange, placeholder = "0", ariaLabel }) {
  const [focused, setFocused] = useState(false);
  return (
    <input
      className={styles.input}
      type="text"
      inputMode="decimal"
      aria-label={ariaLabel}
      placeholder={placeholder}
      value={focused ? (value === "" || value === 0 ? "" : value) : formatInputNumber(value)}
      onChange={(event) => {
        const raw = event.target.value.replace(/[^0-9.]/g, "");
        onChange(raw === "" ? "" : Number.parseFloat(raw));
      }}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
    />
  );
}

function TextInput({ value, onChange, placeholder, ariaLabel }) {
  return (
    <input
      className={styles.input}
      type="text"
      aria-label={ariaLabel}
      placeholder={placeholder}
      value={value}
      onChange={(event) => onChange(event.target.value)}
    />
  );
}

function HousingHead({ icon: Icon, title, detail, light = false }) {
  return <><span className={styles.shellFace} aria-hidden="true" /><header className={`${styles.housingHead} ${light ? styles.light : ""}`}>
    <span className={styles.housingIcon}><Icon aria-hidden="true" /></span><div><h2>{title}</h2>{detail && <p>{detail}</p>}</div>
    <span className={styles.stripes} aria-hidden="true"><i /><i /><i /><i /></span></header></>;
}

function DonutChart({ data, active, onActive, displayFrequency, total, size = 270 }) {
  const svgRef = useRef(null);
  const hovered = data.find((item) => item.id === active);

  useEffect(() => {
    if (!svgRef.current || data.length === 0) return;
    const svg = select(svgRef.current);
    svg.selectAll("*").remove();

    const radius = size / 2;
    const group = svg
      .attr("width", size)
      .attr("height", size)
      .attr("viewBox", `0 0 ${size} ${size}`)
      .append("g")
      .attr("transform", `translate(${radius},${radius})`);
    const pieGenerator = pie().value((item) => item.value).sort(null).padAngle(0.004);
    const arc = d3Arc().innerRadius(radius * 0.6).outerRadius(radius * 0.88).cornerRadius(5);
    const hoverArc = d3Arc().innerRadius(radius * 0.57).outerRadius(radius * 0.93).cornerRadius(5);
    const paths = group
      .selectAll("path")
      .data(pieGenerator(data))
      .enter()
      .append("path")
      .attr("d", arc)
      .attr("fill", (item) => item.data.color)
      .attr("stroke", "#111411")
      .attr("stroke-width", 2)
      .attr("data-chart-id", (item) => item.data.id)
      .attr("opacity", 1);

    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) paths
      .transition()
      .duration(650)
      .delay((item, index) => index * 55)
      .ease(easeCubicOut)
      .attrTween("d", (item) => {
        const tween = interpolate(
          { startAngle: item.startAngle, endAngle: item.startAngle },
          item,
        );
        return (progress) => arc(tween(progress));
      })
      .attr("opacity", 1);

    paths
      .style("cursor", "pointer")
      .on("mouseenter", function handleEnter(event, item) {
        select(this).transition().duration(150).attr("d", hoverArc);
        onActive(item.data.id);
      })
      .on("mouseleave", function handleLeave() {
        select(this).transition().duration(150).attr("d", arc);
        onActive(null);
      })
      .on("click", (_, item) => onActive(item.data.id));
    return () => { paths.interrupt(); };
  }, [data, size, onActive]);

  useEffect(() => {
    select(svgRef.current).selectAll("path").attr("opacity", function () {
      return !active || this.dataset.chartId === active ? 1 : .45;
    });
  }, [active, data]);

  return (
    <div className={styles.donutWrap}>
      <svg ref={svgRef} aria-label="Spending breakdown chart" role="img" />
      <div
        className={styles.donutCenter}
        style={{ "--donut-colour": hovered?.color || COLOURS.purple }}
      >
        <small>{hovered?.label || "Total spending"}</small>
        <strong>{formatCurrency(yearToDisplay(hovered?.value ?? total, displayFrequency))}</strong>
        <small>/{frequencyShort(displayFrequency)} · {hovered ? hovered.percent + "%" : data.length + " categories"}</small>
      </div>
    </div>
  );
}

function EmptyState({ color, onAdd, onAddBig }) {
  return (
    <div className={styles.emptyState} style={{ "--cat-color": color }}>
      <span className={styles.emptyIcon}>
        <Sparkles size={21} />
      </span>
      <p>Nothing here yet. Add only what belongs in the life you actually want.</p>
      <div className={styles.itemActions}>
        <button className={`${styles.addButton} ${styles.addButtonPrimary}`} onClick={onAdd} type="button">
          <Plus size={15} /> Add item
        </button>
        <button className={styles.addButton} onClick={onAddBig} type="button">
          <Gem size={15} /> Big purchase
        </button>
      </div>
    </div>
  );
}

export default function DreamLifeCalculatorClient() {
  const [activeCategory, setActiveCategory] = useState(null);
  const [categories, setCategories] = useState(buildDefaults);
  const [displayFrequency, setDisplayFrequency] = useState("weekly");
  const [taxMode, setTaxMode] = useState("ato");
  const [simpleRate, setSimpleRate] = useState(30);
  const [includeHelp, setIncludeHelp] = useState(false);
  const [includeSuper, setIncludeSuper] = useState(false);
  const [showShare, setShowShare] = useState(false);
  const [showHelp, setShowHelp] = useState(false);
  const [showReset, setShowReset] = useState(false);
  const [shareNotice, setShareNotice] = useState("");
  const [removingItems, setRemovingItems] = useState(new Set());
  const [newItems, setNewItems] = useState(new Set());
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const saved = loadState();
    if (!saved) return;
    if (saved.categories) setCategories(normaliseSavedCategories(saved.categories));
    if (saved.displayFreq) setDisplayFrequency(saved.displayFreq);
    if (saved.taxMode) setTaxMode(saved.taxMode);
    if (saved.simpleRate != null) setSimpleRate(saved.simpleRate);
    if (saved.includeHECS != null) setIncludeHelp(saved.includeHECS);
    if (saved.includeSuper != null) setIncludeSuper(saved.includeSuper);
  }, []);

  useEffect(() => {
    if (!mounted) return;
    saveState({
      categories,
      displayFreq: displayFrequency,
      taxMode,
      simpleRate,
      includeHECS: includeHelp,
      includeSuper,
    });
  }, [categories, displayFrequency, includeHelp, includeSuper, mounted, simpleRate, taxMode]);

  const totals = useMemo(() => {
    const byCategory = {};
    let grandYearly = 0;

    categories.forEach((category) => {
      let categoryYearly = 0;
      category.items.forEach((item) => {
        if (item.isBigTicket && item.totalPrice > 0 && item.years > 0) {
          categoryYearly += item.totalPrice / item.years;
        } else {
          categoryYearly += frequencyToYear(item.amount, item.freq);
        }
      });
      byCategory[category.id] = categoryYearly;
      grandYearly += categoryYearly;
    });

    return { byCategory, grandYearly };
  }, [categories]);

  const income = useMemo(() => {
    const net = totals.grandYearly;
    if (taxMode === "ato") {
      const gross = grossFromNet(net, includeHelp);
      const tax = calcTax(gross);
      const medicare = calcMedicare(gross);
      const help = includeHelp ? calcHelp(gross) : 0;
      const packageValue = includeSuper ? Math.round(gross * (1 + SUPER_RATE)) : gross;
      return { gross, tax, medicare, help, packageValue };
    }

    const gross = grossSimple(net, simpleRate);
    const packageValue = includeSuper ? Math.round(gross * (1 + SUPER_RATE)) : gross;
    return { gross, tax: gross - net, medicare: 0, help: 0, packageValue };
  }, [includeHelp, includeSuper, simpleRate, taxMode, totals.grandYearly]);

  const displayedLifeCost = yearToDisplay(totals.grandYearly, displayFrequency);
  const displayedIncomeTarget = yearToDisplay(
    includeSuper ? income.packageValue : income.gross,
    displayFrequency,
  );
  const incomeParts = [
    { label: "After-tax lifestyle cost", value: totals.grandYearly, colour: COLOURS.mint },
    { label: taxMode === "simple" ? "Combined deductions" : "Income tax estimate", value: income.tax, colour: COLOURS.pink },
    ...(taxMode === "ato" ? [{ label: "Medicare allowance", value: income.medicare, colour: COLOURS.yellow }] : []),
    ...(includeHelp && taxMode === "ato" ? [{ label: "HELP repayment estimate", value: income.help, colour: COLOURS.purple }] : []),
    ...(includeSuper ? [{ label: "Employer super", value: Math.max(0, income.packageValue - income.gross), colour: COLOURS.blue }] : []),
  ];
  const itemCount = categories.reduce((sum, category) => sum + category.items.length, 0);

  const sortedCategories = useMemo(
    () =>
      categories
        .filter((category) => (totals.byCategory[category.id] || 0) > 0)
        .sort(
          (first, second) =>
            (totals.byCategory[second.id] || 0) - (totals.byCategory[first.id] || 0),
        ),
    [categories, totals.byCategory],
  );

  const donutData = useMemo(
    () =>
      sortedCategories.map((category) => ({
        id: category.id,
        label: category.label,
        value: totals.byCategory[category.id] || 0,
        color: category.color,
        percent:
          totals.grandYearly > 0
            ? (((totals.byCategory[category.id] || 0) / totals.grandYearly) * 100).toFixed(1)
            : "0",
      })),
    [sortedCategories, totals.byCategory, totals.grandYearly],
  );

  const toggleCategory = (categoryId) =>
    setCategories((current) =>
      current.map((category) =>
        category.id === categoryId ? { ...category, expanded: !category.expanded } : category,
      ),
    );

  const addItem = (categoryId, bigPurchase = false) => {
    const itemId = nextItemId();
    setNewItems((current) => new Set(current).add(itemId));
    setCategories((current) =>
      current.map((category) =>
        category.id === categoryId
          ? {
              ...category,
              expanded: true,
              items: [
                ...category.items,
                {
                  id: itemId,
                  name: "",
                  amount: 0,
                  freq: "weekly",
                  isBigTicket: bigPurchase,
                  totalPrice: 0,
                  years: 5,
                },
              ],
            }
          : category,
      ),
    );
    window.setTimeout(() => {
      setNewItems((current) => {
        const next = new Set(current);
        next.delete(itemId);
        return next;
      });
    }, 450);
  };

  const removeItem = (categoryId, itemId) => {
    setRemovingItems((current) => new Set(current).add(itemId));
    window.setTimeout(() => {
      setCategories((current) =>
        current.map((category) =>
          category.id === categoryId
            ? { ...category, items: category.items.filter((item) => item.id !== itemId) }
            : category,
        ),
      );
      setRemovingItems((current) => {
        const next = new Set(current);
        next.delete(itemId);
        return next;
      });
    }, 280);
  };

  const updateItem = (categoryId, itemId, field, value) =>
    setCategories((current) =>
      current.map((category) =>
        category.id === categoryId
          ? {
              ...category,
              items: category.items.map((item) =>
                item.id === itemId ? { ...item, [field]: value } : item,
              ),
            }
          : category,
      ),
    );

  const addCustomCategory = () => {
    const categoryId = `custom-${Date.now()}`;
    setCategories((current) => [
      ...current,
      {
        id: categoryId,
        icon: "Gem",
        label: "Custom category",
        color: COLOURS.purple,
        prompts: ["What else belongs in the life you want to design?"],
        expanded: true,
        items: [
          {
            id: nextItemId(),
            name: "",
            amount: 0,
            freq: "weekly",
            isBigTicket: false,
            totalPrice: 0,
            years: 5,
          },
        ],
      },
    ]);
  };

  const removeCategory = (categoryId) =>
    setCategories((current) => current.filter((category) => category.id !== categoryId));

  const renameCategory = (categoryId, label) =>
    setCategories((current) =>
      current.map((category) => (category.id === categoryId ? { ...category, label } : category)),
    );

  const resetAll = () => {
    setShowReset(false);
    setCategories(buildDefaults());
    setDisplayFrequency("weekly");
    setTaxMode("ato");
    setSimpleRate(30);
    setIncludeHelp(false);
    setIncludeSuper(false);
  };

  const shareSummary = async () => {
    const summary = `Lifestyle cost after tax: ${formatCurrency(displayedLifeCost)}/${frequencyShort(displayFrequency)}. Estimated gross salary before tax: ${formatCurrency(income.gross)}/year.${includeSuper ? ` Total package including super: ${formatCurrency(income.packageValue)}/year.` : ""} Planning estimate only.`;
    try {
      if (navigator.share) {
        await navigator.share({ title: "My Number", text: summary });
        setShareNotice("Shared");
      } else {
        await navigator.clipboard.writeText(summary);
        setShareNotice("Copied");
      }
    } catch {
      setShareNotice("Ready to screenshot");
    }
    window.setTimeout(() => setShareNotice(""), 1800);
  };

  return (
    <div className={styles.shell}>
      <a className="skip-link" href="#dream-planner">
        Skip to planner
      </a>

      <PrecisionPublicHeader
        variant="number"
        onShare={() => setShowShare(true)}
        onReset={() => setShowReset(true)}
        onHelp={() => setShowHelp(true)}
      />

      <main className={styles.main}>
        <section className={`${styles.hero} ${styles.heroDepth}`}>
          <div className={styles.heroTopBand} aria-hidden="true"><div className={styles.heroStripes}><span /><span /><span /><span /></div></div>
          <div className={styles.heroBody}>
          <div className={styles.heroCopy}>
            <h1>
              Design your life.
              <span>Know your number.</span>
            </h1>
            <p className={styles.heroLead}>
              Most people pick a career first and hope the lifestyle works out. Flip it. Build the life you
              want, price it honestly, then see the income that could support it.
            </p>
            <div className={styles.heroActions}>
              <PrecisionKey hero label="Know my number" icon="down" tone="purple" href="#dream-planner" />
              <PrecisionKey hero label="How it works" icon="help" onClick={() => setShowHelp(true)} />
            </div>
          </div>

          <div className={styles.heroVisual}>
            <YourNumberConsole />
          </div>
          </div>
        </section>

        <section className={styles.workspace} id="dream-planner" style={{ "--section-colour": COLOURS.purple }}>
          <div className={styles.sectionHeader}>
            <div>
              <p className={styles.sectionKicker}>Build the lifestyle</p>
              <h2 className={styles.sectionTitle}>What does your life cost?</h2>
              <p>Set your own expenses and see the income that could support them.</p>
            </div>
            <div className={styles.frequencyWrap}><span>Display costs as</span><SegmentedControl
              label="Display costs as"
              options={DISPLAY_FREQUENCIES}
              value={displayFrequency}
              onChange={setDisplayFrequency}
            /></div>
          </div>

          <div className={styles.workspaceGrid}>
            <section className={`${styles.categoryColumn} ${styles.precisionHousing}`} aria-label="Your expenses">
              <HousingHead icon={WalletCards} title="Your expenses" detail="Set the costs that belong in your life." light />
              <div className={styles.precisionInsert}>
              <div className={styles.plannerNote}>
                <Lightbulb size={20} />
                <span>
                  Starter amounts are examples, not recommendations. Replace them with the life you actually
                  want—or remove anything that does not belong.
                </span>
              </div>

              <div className={styles.categories}>{categories.map((category) => {
                const Icon = ICONS[category.icon] || Gem;
                const categoryYearly = totals.byCategory[category.id] || 0;
                const isCustom = category.id.startsWith("custom-");

                return (
                  <article
                    className={`${styles.categoryCard} ${category.expanded ? styles.categoryCardOpen : ""}`}
                    key={category.id}
                    style={{ "--cat-color": category.color, "--cat": category.color, "--icon-ink": [COLOURS.purple, COLOURS.blue].includes(category.color) ? "#fff" : "#111411" }}
                  >
                    <div
                      className={styles.categoryTrigger}
                    >
                      <button
                        type="button"
                        className={styles.categoryToggle}
                        aria-expanded={category.expanded}
                        aria-controls={`category-body-${category.id}`}
                        aria-label={`Toggle ${category.label}`}
                        onClick={() => toggleCategory(category.id)}
                      />
                      <span className={styles.categoryIcon} aria-hidden="true">
                        <Icon size={19} />
                      </span>
                      <span className={styles.categoryTitleRow}>
                        {isCustom ? (
                          <span className={`${styles.fieldControl} ${styles.categoryNameControl}`}>
                            <input
                              className={styles.customCategoryName}
                              value={category.label}
                              aria-label="Custom category name"
                              onClick={(event) => event.stopPropagation()}
                              onChange={(event) => renameCategory(category.id, event.target.value)}
                            />
                          </span>
                        ) : (
                          <span className={styles.categoryTitle}>
                            {category.label}
                          </span>
                        )}
                        <Tip prompts={category.prompts} name={category.label} />
                      </span>
                      <>
                        <span className={styles.categoryTotal}>
                          {formatCurrency(yearToDisplay(categoryYearly, displayFrequency))}/
                          {frequencyShort(displayFrequency)}
                        </span>
                        <span className={styles.categoryChevron}><ChevronDown size={18} /></span>
                      </>
                    </div>

                    {category.expanded ? (
                      <div className={styles.categoryBody} id={`category-body-${category.id}`}>
                        {category.items.length === 0 ? (
                          <EmptyState
                            color={category.color}
                            onAdd={() => addItem(category.id)}
                            onAddBig={() => addItem(category.id, true)}
                          />
                        ) : (
                          <>
                            <div className={styles.itemList}>
                              {category.items.map((item) => (
                                <div
                                  className={`${styles.itemRow} ${
                                    newItems.has(item.id) ? styles.itemRowNew : ""
                                  } ${removingItems.has(item.id) ? styles.itemRowRemoving : ""}`}
                                  key={item.id}
                                >
                                  <label className={styles.field}>
                                    <span className={styles.fieldLabel}>Item</span>
                                    <span className={styles.fieldControl}>
                                      <TextInput
                                        value={item.name}
                                        onChange={(value) => updateItem(category.id, item.id, "name", value)}
                                        placeholder={item.isBigTicket ? "Big purchase name" : "Item name"}
                                        ariaLabel={`${category.label} item name`}
                                      />
                                    </span>
                                  </label>

                                  <label className={styles.field}>
                                    <span className={styles.fieldLabel}>
                                      {item.isBigTicket ? "Total price" : "Amount"}
                                    </span>
                                    <span className={styles.fieldControl}>
                                      <span className={styles.currencyWrap}>
                                        <CurrencyInput
                                          value={item.isBigTicket ? item.totalPrice : item.amount}
                                          onChange={(value) =>
                                            updateItem(
                                              category.id,
                                              item.id,
                                              item.isBigTicket ? "totalPrice" : "amount",
                                              value,
                                            )
                                          }
                                          ariaLabel={`${item.name || category.label} amount`}
                                        />
                                      </span>
                                    </span>
                                  </label>

                                  <label className={styles.field}>
                                    <span className={styles.fieldLabel}>
                                      {item.isBigTicket ? "Pay off over" : "Frequency"}
                                    </span>
                                    <span className={styles.fieldControl}>
                                      {item.isBigTicket ? (
                                        <CurrencyInput
                                          value={item.years}
                                          onChange={(value) => updateItem(category.id, item.id, "years", value || 0)}
                                          placeholder="Years"
                                          ariaLabel={`${item.name || category.label} payoff years`}
                                        />
                                      ) : (
                                        <select
                                          className={styles.select}
                                          value={item.freq}
                                          aria-label={`${item.name || category.label} frequency`}
                                          onChange={(event) =>
                                            updateItem(category.id, item.id, "freq", event.target.value)
                                          }
                                        >
                                          {FREQUENCIES.map((frequency) => (
                                            <option key={frequency.value} value={frequency.value}>
                                              {frequency.label}
                                            </option>
                                          ))}
                                        </select>
                                      )}
                                    </span>
                                  </label>

                                  <button
                                    className={styles.removeButton}
                                    type="button"
                                    aria-label={`Remove ${item.name || "item"}`}
                                    onClick={() => removeItem(category.id, item.id)}
                                  >
                                    <Trash2 size={17} />
                                  </button>

                                  {item.isBigTicket && item.totalPrice > 0 && item.years > 0 ? (
                                    <p className={styles.bigPurchaseNote}>
                                      {formatCurrency(
                                        yearToDisplay(item.totalPrice / item.years, displayFrequency),
                                      )}
                                      /{frequencyShort(displayFrequency)} for {item.years} year
                                      {item.years === 1 ? "" : "s"}
                                    </p>
                                  ) : null}
                                </div>
                              ))}
                            </div>

                            <div className={styles.itemActions}>
                              <button
                                className={`${styles.addButton} ${styles.addButtonPrimary}`}
                                onClick={() => addItem(category.id)}
                                type="button"
                              >
                                <Plus size={15} /> Add item
                              </button>
                              <button
                                className={styles.addButton}
                                onClick={() => addItem(category.id, true)}
                                type="button"
                              >
                                <Gem size={15} /> Add big purchase
                              </button>
                            </div>
                          </>
                        )}

                        {isCustom ? (
                          <button
                            className={styles.quietButton}
                            onClick={() => removeCategory(category.id)}
                            type="button"
                          >
                            Remove this custom category
                          </button>
                        ) : null}
                      </div>
                    ) : null}
                  </article>
                );
              })}</div>

              <button
                className={`${styles.addButton} ${styles.customCategoryButton}`}
                onClick={addCustomCategory}
                type="button"
              >
                <Plus size={16} /> Add a custom category
              </button>
              <a className={styles.backToResult} href="#your-number-result">Back to your number</a>
              </div>
            </section>

            <aside className={styles.resultsRail}>
              <section className={`${styles.precisionHousing} ${styles.lifeNumberCard}`} aria-live="polite" id="your-number-result">
                <HousingHead icon={Gem} title="Your number" />
                <div className={styles.resultContent}>
                  <p className={styles.resultLabel}>Your lifestyle cost · after tax</p>
                  <AnimatedCurrency value={displayedLifeCost} className={styles.bigNumber} suffix={`/${frequencyShort(displayFrequency)}`} />
                  <div className={styles.numberUnderline} />
                  <div className={styles.resultMeta}><span>{formatCurrency(totals.grandYearly)}/year</span><span>{itemCount} line items</span></div>
                  <div className={`${styles.precisionInsert} ${styles.darkReadout} ${styles.incomeReadout}`}>
                    <div><p className={styles.readoutLabel}>{includeSuper ? "Estimated total package including super" : "Estimated gross salary"}</p>
                      <AnimatedCurrency value={includeSuper ? income.packageValue : income.gross} className={styles.incomeTargetValue} />
                      <span className={styles.readoutPeriod}>/year</span>
                      <p className={styles.readoutSecondary}>{includeSuper ? `Base salary before tax: ${formatCurrency(income.gross)}/year` : `About ${formatCurrency(displayedIncomeTarget)}/${frequencyShort(displayFrequency)} before tax`}</p>
                    </div>
                    <button className={styles.precisionMini} type="button" onClick={() => setShowShare(true)}>Share <Share2 size={15} /></button>
                  </div>
                  <p className={styles.resultNote}>Planning estimate only. Change the inputs to see what your lifestyle could require.</p>
                </div>
              </section>
              <section className={`${styles.precisionHousing} ${styles.incomeSection}`} id="income-model">
                <HousingHead icon={WalletCards} title="What might you need to earn?" detail="Adjust the estimate to suit your situation." />
                <div className={styles.precisionInsert}>
                  <div className={styles.taxSegments}><SegmentedControl label="Income estimate mode" options={[{ value: "ato", label: "Australian settings" }, { value: "simple", label: "Simple percentage" }]} value={taxMode} onChange={setTaxMode} /></div>
                  <div className={styles.modelToggles}>
                    <button className={styles.precisionToggle} onClick={() => setIncludeHelp((value) => !value)} type="button" aria-pressed={includeHelp}>HELP debt <span className={styles.switch} aria-hidden="true" /></button>
                    <button className={styles.precisionToggle} onClick={() => setIncludeSuper((value) => !value)} type="button" aria-pressed={includeSuper}>Include super <span className={styles.switch} aria-hidden="true" /></button>
                  </div>
                  {taxMode === "simple" && <label className={styles.simpleRate}><span>Combined deduction rate</span><strong>{simpleRate}%</strong><input type="range" min={10} max={50} step={1} value={simpleRate} onChange={(event) => setSimpleRate(Number.parseInt(event.target.value, 10))} /></label>}
                  <div className={styles.statlist}>
                    {incomeParts.map(({label, value, colour}) => <div className={styles.statline} key={label}><span><i style={{ "--t": colour }} aria-hidden="true" />{label}</span><b>{formatCurrency(value)}</b></div>)}
                    <div className={`${styles.statline} ${styles.total}`}><span>{includeSuper ? "Estimated total package including super" : "Estimated gross salary"}</span><b>{formatCurrency(includeSuper ? income.packageValue : income.gross)}</b></div>
                  </div>
                  <div className={styles.incomeBar} aria-hidden="true">{incomeParts.filter(({value}) => value > 0).map(({label, value, colour}) => <span key={label} style={{ flex: value, background: colour }} />)}</div>
                  <p className={styles.modelCaption}>Annual figures · {taxMode === "ato" ? `FY ${TAX_YEAR} resident brackets` : `${simpleRate}% combined deduction rate`}</p>
                  <details className={styles.assumptionDetail}><summary>How the estimate works</summary><p>
                Planning estimate only. Australian mode uses {TAX_YEAR} resident tax brackets, a simple 2%
                Medicare allowance, 12% super when selected, and current marginal HELP settings. It does not
                model offsets, deductions, Medicare reductions or surcharge, family circumstances, other
                repayment-income adjustments, or every payroll rule. Check the official{" "}
                <a href="https://www.ato.gov.au/tax-rates-and-codes" target="_blank" rel="noreferrer">
                  ATO rates
                </a>{" "}
                and{" "}
                <a
                  href="https://www.studyassist.gov.au/managing-and-repaying-your-loan/loan-repayments"
                  target="_blank"
                  rel="noreferrer"
                >
                  StudyAssist guidance
                </a>{" "}
                for your situation.

                  </p></details>
                </div>
              </section>
              <div className={styles.saveStatus}><CheckCircle2 size={14} /> Changes save automatically on this device</div>
            </aside>
          </div>
        </section>

        {sortedCategories.length > 0 ? (
          <section
            className={`${styles.precisionHousing} ${styles.breakdownSection}`}
            id="spending-breakdown"
            style={{ "--section-colour": COLOURS.blue }}
          >
            <HousingHead icon={Gem} title="Where does the money go?" detail="See the trade-offs behind your number." light />
            <div className={styles.precisionInsert}>
              <div className={styles.breakdownLayout}>
                <div className={`${styles.precisionInsert} ${styles.darkReadout} ${styles.chartDisplay}`}>
                  <p className={styles.chartLabel}>Lifestyle cost breakdown</p>
                  <DonutChart data={donutData} active={activeCategory} onActive={setActiveCategory} displayFrequency={displayFrequency} total={totals.grandYearly} />
                  <p className={styles.chartFooter}>Hover, tap or select a category to explore.</p>
                </div>
                <div className={styles.breakdownList}>
                  {sortedCategories.map((category) => {
                    const yearly = totals.byCategory[category.id] || 0;
                    const percentage = totals.grandYearly > 0 ? (yearly / totals.grandYearly) * 100 : 0;
                    const Icon = ICONS[category.icon] || Gem;
                    return (
                      <button
                        type="button"
                        aria-pressed={activeCategory === category.id}
                        onFocus={() => setActiveCategory(category.id)}
                        onBlur={() => setActiveCategory(null)}
                        onPointerEnter={(event) => { if (event.pointerType === "mouse") setActiveCategory(category.id); }}
                        onPointerLeave={(event) => { if (event.pointerType === "mouse") setActiveCategory(null); }}
                        onClick={() => setActiveCategory(category.id)}
                        className={styles.breakdownRow}
                        key={category.id}
                        style={{
                          "--row-colour": category.color,
                          "--row-width": `${percentage}%`,
                        }}
                      >
                        <span className={styles.breakdownIcon}>
                          <Icon size={15} />
                        </span>
                        <span className={styles.breakCopy}>
                          <span className={styles.breakdownName}>
                            <span>{category.label}</span>
                            <span>
                              {formatCurrency(yearToDisplay(yearly, displayFrequency))}/
                              {frequencyShort(displayFrequency)}
                            </span>
                          </span>
                          <span className={styles.barTrack}>
                            <span className={styles.barFill} />
                          </span>
                        </span>
                        <span className={styles.breakdownPct}>{percentage.toFixed(1)}%</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </section>
        ) : null}
      </main>

      <footer className={styles.footer}>
        <Link href="/" aria-label="All That's Next home"><Image src={ATN_LOGO} alt="All That's Next" width={ATN_LOGO_WIDTH} height={ATN_LOGO_HEIGHT} unoptimized /></Link>
        <span>ATN-01 / Your Number / Planning estimate only</span>
        <span>
          Built by <Link href="/">All That&apos;s Next</Link>
        </span>
      </footer>

      {showShare ? (
        <CalculatorDialog id="share-title" title="Share your number" icon={Share2} onClose={() => setShowShare(false)}>
            <div className={`${styles.precisionHousing} ${styles.shareCard}`}>
              <span className={styles.shellFace} aria-hidden="true" />
              <div className={styles.shareCardTop}>
                <span className={styles.microLabel}>ATN-01 / YOUR NUMBER</span>
                <span className={styles.shareStripes} aria-hidden="true"><i /><i /><i /><i /></span>
              </div>
              <div className={styles.shareFace}><p className={styles.resultLabel}>Your lifestyle cost · after tax</p>
              <span className={styles.bigNumber}>
                {formatCurrency(displayedLifeCost)}
                <small>/{frequencyShort(displayFrequency)}</small>
              </span>
              <div className={styles.numberUnderline} /><div className={`${styles.precisionInsert} ${styles.darkReadout} ${styles.shareGross}`}><span>Estimated gross salary before tax</span><b>{formatCurrency(income.gross)}<span>/year</span></b>{includeSuper && <span>Total package including super: {formatCurrency(income.packageValue)}/year</span>}</div>
              </div>
              <div className={styles.shareRows}>
                {sortedCategories.slice(0, 4).map((category) => (
                  <div
                    className={styles.shareRow}
                    key={category.id}
                    style={{ "--share-colour": category.color }}
                  >
                    <span>{category.label}</span>
                    <strong>
                      {formatCurrency(
                        yearToDisplay(totals.byCategory[category.id] || 0, displayFrequency),
                      )}
                      /{frequencyShort(displayFrequency)}
                    </strong>
                  </div>
                ))}
              </div>
              <p className={styles.shareFoot}>{taxMode === "ato" ? `FY ${TAX_YEAR} settings` : `${simpleRate}% combined deduction rate`}<br />Planning estimate only<br /><b>ALLTHATSNEXT.COM/YOUR-NUMBER</b></p>
            </div>
            <div className={styles.modalActions}>
              <PrecisionKey className={styles.dialogKey} label={shareNotice || "Share summary"} icon={<Share2 aria-hidden="true" />} tone="mint" onClick={shareSummary} />
              <PrecisionKey className={styles.dialogKey} label="Done" onClick={() => setShowShare(false)} />
            </div>
            <p className={styles.modalNote}>You can also screenshot the card. No private budget data is uploaded.</p>
        </CalculatorDialog>
      ) : null}

      {showHelp ? (
        <CalculatorDialog id="help-title" title="How it works" icon={Lightbulb} onClose={() => setShowHelp(false)}>
            <div className={styles.helpSteps}>
              {[
                {
                  number: "1",
                  color: COLOURS.purple,
                  title: "Build the life",
                  text: "Work through each category. Replace the starter amounts and remove what does not belong.",
                },
                {
                  number: "2",
                  color: COLOURS.mint,
                  title: "Watch the number move",
                  text: "Your weekly, monthly or yearly number updates instantly and saves on this device.",
                },
                {
                  number: "3",
                  color: COLOURS.yellow,
                  title: "Estimate the income",
                  text: "Choose Australian settings or a simple rate, then test HELP debt and super.",
                },
                {
                  number: "4",
                  color: COLOURS.pink,
                  title: "Question the trade-offs",
                  text: "Use the breakdown to decide what matters, what can change and what income paths are realistic.",
                },
              ].map((step) => (
                <div className={styles.helpStep} key={step.number} style={{ "--help-colour": step.color }}>
                  <span className={styles.helpStepNumber}>{step.number}</span>
                  <div>
                    <h3>{step.title}</h3>
                    <p>{step.text}</p>
                  </div>
                </div>
              ))}
            </div>
            <PrecisionKey className={`${styles.dialogKey} ${styles.dialogFullKey}`} label="Start building" tone="mint" onClick={() => setShowHelp(false)} />
        </CalculatorDialog>
      ) : null}
      {showReset && <CalculatorDialog id="reset-title" title="Reset calculator" icon={Trash2} onClose={() => setShowReset(false)}>
        <p>Reset every category and setting to the starter values?</p>
        <div className={styles.modalActions}>
          <PrecisionKey className={styles.dialogKey} label="Cancel" onClick={() => setShowReset(false)} />
          <PrecisionKey className={`${styles.dialogKey} ${styles.dialogResetKey}`} label="Reset" onClick={resetAll} />
        </div>
      </CalculatorDialog>}
    </div>
  );
}
