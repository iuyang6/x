"use client";
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Sparkles,
  CalendarHeart,
  MapPin,
  CheckCircle2,
  AlertCircle,
  ChevronRight,
  Star,
  Heart,
} from "lucide-react";

const MAX_SLOTS = 3;

const DATES = [
  { label: "4月18日 周六", value: "2026-04-18" },
  { label: "4月19日 周日", value: "2026-04-19" },
];

function cn(...classes: (string | boolean | undefined | null)[]) {
  return classes.filter(Boolean).join(" ");
}

interface TimeSlot {
  time: string;
  booked: number;
}

interface StyleItem {
  id: number;
  name: string;
  desc: string;
  img: string;
}

const generateTimeSlots = (
  startHour: number,
  endHour: number,
  intervalMinutes: number
): TimeSlot[] => {
  const result: TimeSlot[] = [];
  for (let h = startHour; h < endHour; h++) {
    for (let m = 0; m < 60; m += intervalMinutes) {
      let booked = Math.floor(Math.random() * (MAX_SLOTS + 1));
      if (h === 10 && m < 40) booked = MAX_SLOTS;
      const timeStr = `${h.toString().padStart(2, "0")}:${m.toString().padStart(2, "0")}`;
      result.push({ time: timeStr, booked });
    }
  }
  result.push({ time: `${endHour.toString().padStart(2, "0")}:00`, booked: 0 });
  return result;
};

const STYLES: StyleItem[] = [
  {
    id: 1,
    name: "元气碎钻妆",
    desc: "主打眼下碎钻，高光通透，适合水光感打歌服",
    img: "/style_crystal.png",
  },
  {
    id: 2,
    name: "清冷涂鸦妆",
    desc: "面部小手绘/爱心Logo，适合酷飒风应援",
    img: "/style_graffiti.png",
  },
  {
    id: 3,
    name: "极速闪片妆",
    desc: "大颗粒亮片点缀，场馆灯光下极致闪耀",
    img: "/style_glitter.png",
  },
];

export default function BookingPage() {
  const [slots, setSlots] = useState<TimeSlot[]>([]);
  const [selectedDate, setSelectedDate] = useState<string>(DATES[0].value);
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);
  const [selectedStyleId, setSelectedStyleId] = useState<number | null>(null);
  const [mounted, setMounted] = useState(false);
  const [pressureCount, setPressureCount] = useState(12);

  useEffect(() => {
    setSlots(generateTimeSlots(10, 18, 20));
    setMounted(true);
    const timer = setInterval(() => {
      setPressureCount((prev) => (prev > 2 ? prev - 1 : 2));
    }, 15000);
    return () => clearInterval(timer);
  }, []);

  // Reset slot when date changes and re-generate availability
  useEffect(() => {
    setSelectedSlot(null);
    setSlots(generateTimeSlots(10, 18, 20));
  }, [selectedDate]);

  if (!mounted) return null;

  const canBook = !!selectedSlot && !!selectedStyleId;

  return (
    <div className="min-h-screen font-sans overflow-x-hidden" style={{ fontFamily: "'Inter', sans-serif" }}>
      {/* Holographic Background */}
      <div className="fixed inset-0 z-[-1] bg-gradient-to-tr from-slate-100 via-[#e0ebff] to-[#f4f2ff]">
        <div className="absolute inset-0" style={{ background: "radial-gradient(circle at 50% 0%, rgba(255,255,255,0.8), transparent 70%)" }} />
        <div className="absolute inset-0 opacity-30" style={{ backgroundImage: "radial-gradient(circle, #c4b5fd 1px, transparent 1px)", backgroundSize: "30px 30px" }} />
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-blue-300 blur-[100px] opacity-40 animate-pulse-slow" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-purple-300 blur-[120px] opacity-30 animate-pulse-slow-reverse" />
      </div>

      <div className="max-w-md mx-auto pb-36">
        {/* Hero Header */}
        <motion.header
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="pt-10 pb-6 px-6 relative"
        >
          <div className="absolute top-8 right-6 text-purple-400 opacity-60 animate-spin-slow">
            <Sparkles size={40} strokeWidth={1} />
          </div>
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-1.5 px-3 py-1 mb-5 rounded-full bg-white/50 border border-white/70 backdrop-blur-md shadow-sm"
          >
            <Star size={12} className="text-purple-600 fill-purple-600" />
            <span className="text-xs font-medium text-purple-700 tracking-wider">TF四代 [重庆站]</span>
          </motion.div>

          <h1 className="text-3xl font-light tracking-tight text-slate-800 leading-snug mb-4">
            战妆特攻队
            <br />
            <span className="font-semibold shimmer-text">闪闪发光见少年</span>
          </h1>

          <div className="flex flex-wrap gap-2">
            {["3人精锐小组", "限量30个名额", "步行5min入场"].map((tag, i) => {
              const colors = [
                "border-blue-200 bg-blue-50/60 text-blue-600",
                "border-purple-200 bg-purple-50/60 text-purple-600",
                "border-rose-200 bg-rose-50/60 text-rose-600",
              ];
              return (
                <span
                  key={i}
                  className={cn("px-2.5 py-1 text-[11px] rounded-full border backdrop-blur-sm font-medium", colors[i])}
                >
                  {tag}
                </span>
              );
            })}
          </div>
        </motion.header>

        <main className="px-4 space-y-6">
          {/* Style Gallery */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <div className="flex items-center gap-2 mb-4 px-1">
              <Heart className="text-pink-400 fill-pink-200" size={18} />
              <h2 className="text-lg font-semibold text-slate-700">楼内同款 · 氛围感妆造</h2>
            </div>
            <div className="flex overflow-x-auto pb-3 gap-4 snap-x hide-scrollbar">
              {STYLES.map((item) => {
                const isActive = selectedStyleId === item.id;
                return (
                  <motion.button
                    whileTap={{ scale: 0.97 }}
                    key={item.id}
                    onClick={() => setSelectedStyleId(item.id)}
                    className={cn(
                      "relative min-w-[220px] snap-center rounded-2xl overflow-hidden border transition-all duration-300 text-left",
                      isActive
                        ? "border-purple-400 ring-2 ring-purple-200/60 bg-white/80 shadow-lg shadow-purple-100"
                        : "border-white/60 bg-white/40 shadow-sm"
                    )}
                  >
                    <div className="h-36 bg-slate-200 relative overflow-hidden">
                      <div
                        className="absolute inset-0 z-10"
                        style={{ background: "linear-gradient(to top, rgba(0,0,0,0.45), transparent)" }}
                      />
                      <img
                        src={item.img}
                        alt={item.name}
                        className="w-full h-full object-cover"
                        loading="lazy"
                      />
                      {isActive && (
                        <div className="absolute top-2 right-2 z-20 bg-purple-500 rounded-full p-1 text-white shadow-md">
                          <CheckCircle2 size={14} />
                        </div>
                      )}
                    </div>
                    <div className="p-3.5">
                      <div className="flex items-center justify-between mb-1">
                        <h3 className="font-semibold text-slate-800 text-sm">{item.name}</h3>
                        <span className="text-[10px] text-purple-500 font-bold">HOT ✨</span>
                      </div>
                      <p className="text-[11px] text-slate-500 leading-relaxed">{item.desc}</p>
                    </div>
                  </motion.button>
                );
              })}
            </div>
          </motion.section>

          {/* Booking Time Grid */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="p-5 rounded-3xl bg-white/40 backdrop-blur-xl border border-white/60 shadow-[0_8px_32px_rgba(0,0,0,0.04)] relative overflow-hidden"
          >
            <div className="absolute inset-0 rounded-3xl border border-white/80 pointer-events-none mix-blend-overlay" />

            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <CalendarHeart className="text-purple-500" size={18} />
                <h2 className="text-lg font-semibold text-slate-700">档期预约</h2>
              </div>
            </div>

            {/* Date Tabs */}
            <div className="flex gap-2 mb-5 p-1 rounded-xl bg-slate-100/60 backdrop-blur-sm">
              {DATES.map((d) => (
                <button
                  key={d.value}
                  onClick={() => setSelectedDate(d.value)}
                  className={cn(
                    "flex-1 py-2 rounded-lg text-xs font-semibold transition-all duration-200",
                    selectedDate === d.value
                      ? "bg-white text-purple-600 shadow-sm"
                      : "text-slate-400 hover:text-slate-600"
                  )}
                >
                  {d.label}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-4 gap-2">
              {slots.map((slot) => {
                const remaining = MAX_SLOTS - slot.booked;
                const isFull = remaining === 0;
                const isSelected = selectedSlot === slot.time;
                const isLow = !isFull && remaining === 1;

                return (
                  <motion.button
                    whileTap={!isFull ? { scale: 0.94 } : {}}
                    key={slot.time}
                    disabled={isFull}
                    onClick={() => setSelectedSlot(slot.time)}
                    className={cn(
                      "p-2 rounded-xl flex flex-col items-center justify-center border transition-all duration-200",
                      isFull
                        ? "bg-slate-100/60 border-slate-200/50 text-slate-300 cursor-not-allowed"
                        : isSelected
                        ? "bg-gradient-to-br from-purple-400 to-blue-400 border-transparent text-white shadow-md shadow-purple-200/50"
                        : "bg-white/60 border-white/80 text-slate-700 hover:bg-white/90 hover:shadow-sm active:scale-95"
                    )}
                  >
                    <span className="text-[12px] font-semibold leading-none">{slot.time}</span>
                    <span
                      className={cn(
                        "text-[9px] mt-1 leading-none font-medium",
                        isFull
                          ? "text-slate-300"
                          : isSelected
                          ? "text-purple-100"
                          : isLow
                          ? "text-rose-500"
                          : "text-slate-400"
                      )}
                    >
                      {isFull ? "已满员" : `余 ${remaining}`}
                    </span>
                  </motion.button>
                );
              })}
            </div>

            <div className="mt-4 flex items-center justify-center gap-5 text-[10px] text-slate-400">
              <span className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-sm bg-white/60 border border-white/80 inline-block" />
                可预约
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-sm bg-gradient-to-br from-purple-400 to-blue-400 inline-block" />
                已选
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-sm bg-slate-100/60 border border-slate-200/50 inline-block" />
                已满
              </span>
            </div>
          </motion.section>

          {/* Exclusive Perks */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="p-4 rounded-2xl bg-gradient-to-r from-pink-50/70 to-purple-50/70 backdrop-blur-md border border-pink-100/60 flex items-start gap-3"
          >
            <div className="bg-pink-100 p-2.5 rounded-full text-pink-500 shrink-0 mt-0.5 shadow-sm">
              <Sparkles size={15} />
            </div>
            <div>
              <h3 className="text-sm font-semibold text-slate-800 mb-1.5 flex items-center gap-1.5">
                预约专属福利 🎁
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-pink-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-pink-500" />
                </span>
              </h3>
              <p className="text-[11px] text-slate-600 leading-relaxed">
                预约即送{" "}
                <strong className="text-pink-600">【四代成员同款应援纹身贴】</strong>（随机） +
                现场专业补妆湿巾！持妆嗨到底。
              </p>
            </div>
          </motion.section>

          {/* Safety & Rules */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="px-1 pb-4 space-y-3"
          >
            <div className="flex gap-2.5 items-start text-[11px] text-slate-500">
              <CheckCircle2 size={14} className="text-emerald-400 shrink-0 mt-0.5" />
              <p>使用植村秀/毛戈平/MAC等专业线彩妆，粉扑抛弃式，刷具<strong className="font-semibold text-slate-600">一人一消</strong>，敏感肌友好。</p>
            </div>
            <div className="flex gap-2.5 items-start text-[11px] text-slate-500">
              <AlertCircle size={14} className="text-rose-400 shrink-0 mt-0.5" />
              <p>演唱会妆造属性特殊，<strong className="font-semibold text-slate-600">提前24小时可全退</strong>，超时不退；迟到15min自动延后处理。</p>
            </div>
            <div className="flex gap-2.5 items-start text-[11px] text-slate-500">
              <MapPin size={14} className="text-blue-400 shrink-0 mt-0.5" />
              <p>重庆国际博览中心旁 · 凯悦酒店910室（步行约5分钟入场）。</p>
            </div>
          </motion.section>
        </main>
      </div>

      {/* Fixed Bottom CTA */}
      <div className="fixed bottom-0 left-0 right-0 z-50 p-4 pb-8 bg-gradient-to-t from-white/95 via-white/80 to-transparent backdrop-blur-sm">
        <div className="max-w-md mx-auto relative">
          <AnimatePresence>
            <motion.div
              key="pressure"
              initial={{ opacity: 0, y: 8, scale: 0.92 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0 }}
              className="absolute -top-9 left-1/2 -translate-x-1/2 bg-slate-800/90 backdrop-blur-sm text-white text-[10px] py-1.5 px-3.5 rounded-full shadow-lg whitespace-nowrap flex items-center gap-1.5"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse shrink-0" />
              预约火爆，当前名额仅剩 {pressureCount}%！
              <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-slate-800/90 rotate-45" />
            </motion.div>
          </AnimatePresence>

          <motion.button
            whileTap={{ scale: 0.98 }}
            className={cn(
              "w-full flex items-center justify-center gap-2 py-4 rounded-2xl text-white font-semibold text-sm shadow-xl transition-all duration-300",
              canBook
                ? "bg-gradient-to-r from-purple-500 via-indigo-500 to-blue-500 shadow-purple-300/40 hover:shadow-purple-400/50 hover:brightness-105"
                : "bg-slate-300 shadow-none cursor-not-allowed"
            )}
            disabled={!canBook}
          >
            {!selectedStyleId
              ? "请先选择心仪妆造 👆"
              : !selectedSlot
              ? "请选择预约时段 ⏰"
              : `立即锁位 · ${selectedSlot}`}
            <ChevronRight size={18} />
          </motion.button>
        </div>
      </div>
    </div>
  );
}
