"use client";

import {
  ArrowLeft,
  ArrowUp,
  Bot,
  ChevronDown,
  CopyPlus,
  Minus,
  PanelRightOpen,
  Plus,
  Share2,
  Sparkles
} from "lucide-react";
import { PointerEvent, ReactNode, useMemo, useRef, useState } from "react";

type PosterScheme = {
  title: string;
  subtitle: string;
  titleColor: string;
  accentColor: string;
  background: string;
  price: string;
  heroNote: string;
  cta: string;
  points: string[];
};

type ChatMessage = {
  id: string;
  role: "user" | "assistant";
  content: string;
};

const landingPagePrompt = `请生成一个移动端汽车营销落地页设计方案。

业务目标：
用于二手车/新车运营活动，目标是吸引用户预约试驾并留资。

品牌：
AION / 广汽埃安
视觉关键词：国民、温暖、家庭、清爽、可信
主色：蓝色渐变背景
强调色：粉色
卡片：白色圆角卡片

页面规格：
移动端长页，宽 750px，高度自适应。
输出为可编辑低代码 JSON，不要只输出图片。

页面结构：
1. 顶部品牌 Logo 区
2. 主视觉区：车型大图 + 家庭人物 + 活动标题
3. 四个核心卖点
4. 预约试驾表单
5. 活动权益卡片区
6. 车型价格区
7. 底部品牌口号

参考风格：
参考 AION「国民好车 与爱同行」活动页。
蓝色渐变背景，粉色强调，白色圆角权益卡片，整体清爽、亲和、活动感强。

必须输出：
canvas、sections、textElements、imageElements、cards、form、button、legalText 的 JSON。
每个元素包含位置、尺寸、颜色、字体大小、圆角、层级。`;

const initialPoster: PosterScheme = {
  title: "国民好车 与爱同行",
  subtitle: "AION i60",
  titleColor: "#1b5f9d",
  accentColor: "#ff7eb6",
  background: "linear-gradient(180deg, #82c8f3 0%, #4aa5dd 38%, #2d6d9f 100%)",
  price: "9.36万元起",
  heroNote: "家庭出行 · 清爽科技 · 国民优选",
  cta: "立即预约",
  points: ["爱是惊喜 置换补贴至高8000元", "爱是轻松 8万3年0利息", "爱是信任 A级新能源SUV大单品", "爱是心动 国补焕新价9.36万元起"]
};

export default function PreviewEditorPage() {
  const [rightWidth, setRightWidth] = useState(420);
  const [zoom, setZoom] = useState(0.42);
  const [poster, setPoster] = useState(initialPoster);
  const [draft, setDraft] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "m1",
      role: "user",
      content: landingPagePrompt
    },
    {
      id: "m2",
      role: "assistant",
      content: "已基于 AION 活动页 brief 生成一版移动端长落地页 Mock。你可以继续用自然语言调整，例如：大标题颜色改成 #003426，强调色改成 #ff8ab8，按钮文案改成 立即试驾。"
    }
  ]);
  const shellRef = useRef<HTMLDivElement>(null);

  const zoomLabel = useMemo(() => `${Math.round(zoom * 100)}%`, [zoom]);

  function startResize(event: PointerEvent<HTMLDivElement>) {
    event.preventDefault();
    const shell = shellRef.current;
    if (!shell) return;
    const shellRect = shell.getBoundingClientRect();

    function handleMove(moveEvent: globalThis.PointerEvent) {
      const nextRightWidth = shellRect.right - moveEvent.clientX;
      setRightWidth(Math.min(620, Math.max(320, nextRightWidth)));
    }

    function handleUp() {
      window.removeEventListener("pointermove", handleMove);
      window.removeEventListener("pointerup", handleUp);
    }

    window.addEventListener("pointermove", handleMove);
    window.addEventListener("pointerup", handleUp);
  }

  function updateZoom(direction: "in" | "out") {
    setZoom((current) => {
      const next = direction === "in" ? current + 0.08 : current - 0.08;
      return Math.min(1.2, Math.max(0.35, Number(next.toFixed(2))));
    });
  }

  function handleSubmit() {
    const text = draft.trim();
    if (!text) return;

    const update = applyNaturalLanguageEdit(poster, text);
    setPoster(update.nextPoster);
    setMessages((current) => [
      ...current,
      { id: crypto.randomUUID(), role: "user", content: text },
      { id: crypto.randomUUID(), role: "assistant", content: update.reply }
    ]);
    setDraft("");
  }

  return (
    <main ref={shellRef} className="flex h-screen overflow-hidden bg-[#f7f7f5] text-neutral-950">
      <section className="relative flex min-w-[480px] flex-1 flex-col">
        <header className="absolute left-0 right-0 top-0 z-10 flex h-16 items-center justify-between px-5">
          <div className="flex items-center gap-3">
            <a
              href="/"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white text-neutral-700 shadow-sm ring-1 ring-neutral-200 transition hover:bg-neutral-50"
              aria-label="返回首页"
              title="返回首页"
            >
              <ArrowLeft className="h-4 w-4" />
            </a>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-lg font-semibold">车车运营图</h1>
                <ChevronDown className="h-4 w-4 text-neutral-400" />
              </div>
              <p className="text-xs text-neutral-400">Mock 预览 · 可通过右侧对话修改</p>
            </div>
          </div>

          <div className="flex items-center gap-2 rounded-full bg-white px-2 py-1 shadow-sm ring-1 ring-neutral-200">
            <button
              type="button"
              onClick={() => updateZoom("out")}
              className="inline-flex h-8 w-8 items-center justify-center rounded-full text-neutral-600 hover:bg-neutral-100"
              aria-label="缩小"
              title="缩小"
            >
              <Minus className="h-4 w-4" />
            </button>
            <span className="min-w-12 text-center text-sm font-medium text-neutral-600">{zoomLabel}</span>
            <button
              type="button"
              onClick={() => updateZoom("in")}
              className="inline-flex h-8 w-8 items-center justify-center rounded-full text-neutral-600 hover:bg-neutral-100"
              aria-label="放大"
              title="放大"
            >
              <Plus className="h-4 w-4" />
            </button>
          </div>
        </header>

        <div className="flex h-full items-start justify-center overflow-auto px-12 pb-24 pt-24">
          <div
            className="origin-top transition-transform duration-200"
            style={{ transform: `scale(${zoom})` }}
          >
            <PosterPreview poster={poster} />
          </div>
        </div>
      </section>

      <div
        role="separator"
        aria-orientation="vertical"
        aria-label="调整预览区和对话区宽度"
        onPointerDown={startResize}
        className="group relative w-4 cursor-col-resize bg-transparent"
      >
        <div className="absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-neutral-200 transition group-hover:bg-neutral-400" />
        <div className="absolute left-1/2 top-1/2 h-12 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-neutral-300 opacity-60 transition group-hover:bg-neutral-500 group-hover:opacity-100" />
      </div>

      <aside style={{ width: rightWidth }} className="flex min-w-[320px] max-w-[620px] flex-col border-l border-neutral-200 bg-white">
        <header className="flex h-16 shrink-0 items-center justify-between border-b border-neutral-100 px-5">
          <div className="min-w-0">
            <h2 className="truncate text-base font-semibold">AION 国民好车活动落地页</h2>
            <p className="mt-0.5 text-xs text-neutral-400">自然语言编辑方案</p>
          </div>
          <div className="flex items-center gap-1">
            <IconButton label="复制任务">
              <CopyPlus className="h-4 w-4" />
            </IconButton>
            <IconButton label="分享">
              <Share2 className="h-4 w-4" />
            </IconButton>
            <IconButton label="收起面板">
              <PanelRightOpen className="h-4 w-4" />
            </IconButton>
          </div>
        </header>

        <div className="flex-1 overflow-auto px-5 py-5">
          <div className="space-y-4">
            {messages.map((message) => (
              <ChatBubble key={message.id} message={message} />
            ))}

            <div className="rounded-2xl bg-neutral-50 p-3">
              <p className="mb-3 flex items-center gap-2 text-sm font-semibold text-neutral-800">
                <Sparkles className="h-4 w-4 text-emerald-600" />
                当前预览
              </p>
              <div className="overflow-hidden rounded-xl border border-neutral-200 bg-white">
                <div className="scale-[0.18] origin-top-left">
                  <PosterPreview poster={poster} compact />
                </div>
                <div className="h-[430px]" />
              </div>
              <p className="mt-3 text-sm leading-6 text-neutral-600">
                支持 Mock 指令：修改标题颜色、背景色、强调色、标题文案、按钮文案、价格文案。
              </p>
            </div>
          </div>
        </div>

        <div className="shrink-0 border-t border-neutral-100 p-4">
          <div className="rounded-[24px] border border-neutral-200 bg-white p-3 shadow-[0_10px_28px_rgba(0,0,0,0.06)]">
            <textarea
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === "Enter" && !event.shiftKey) {
                  event.preventDefault();
                  handleSubmit();
                }
              }}
              placeholder="例如：大标题的颜色改成 #003426"
              className="min-h-24 w-full resize-none border-0 bg-transparent text-sm leading-6 outline-none placeholder:text-neutral-400"
            />
            <div className="flex items-center justify-between pt-2">
              <div className="flex items-center gap-2 text-sm text-neutral-500">
                <Plus className="h-4 w-4" />
                <Bot className="h-4 w-4" />
                <span>Agent</span>
              </div>
              <button
                type="button"
                onClick={handleSubmit}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-neutral-950 text-white transition hover:bg-neutral-800"
                aria-label="发送"
                title="发送"
              >
                <ArrowUp className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      </aside>
    </main>
  );
}

function IconButton({ label, children }: { label: string; children: ReactNode }) {
  return (
    <button
      type="button"
      className="inline-flex h-9 w-9 items-center justify-center rounded-full text-neutral-500 transition hover:bg-neutral-100 hover:text-neutral-900"
      aria-label={label}
      title={label}
    >
      {children}
    </button>
  );
}

function ChatBubble({ message }: { message: ChatMessage }) {
  const isUser = message.role === "user";
  return (
    <div className={isUser ? "flex justify-end" : "flex justify-start"}>
      <div
        className={`max-w-[92%] rounded-2xl px-4 py-3 text-sm leading-6 ${
          isUser ? "bg-neutral-100 text-neutral-900" : "bg-[#f4f8f5] text-neutral-700"
        }`}
      >
        {message.content}
      </div>
    </div>
  );
}

function PosterPreview({ poster, compact = false }: { poster: PosterScheme; compact?: boolean }) {
  const benefitCards = [
    ["换新礼", "置换补贴至高 6000元"],
    ["金融礼", "至高 7500元 金融贴息"],
    ["充电礼", "免费赠送价值 4900元 充电桩"],
    ["升舱礼", "11扬声器 AIGOSound 音响"],
    ["质保礼", "首任车主三电终身质保"],
    ["服务礼", "专属客户经理一对一服务"]
  ];

  const prices = [
    ["210马劲动版", "10.28万元"],
    ["210标准版", "10.98万元"],
    ["210进阶版", "11.58万元"],
    ["530标准版", "10.98万元"],
    ["530进阶版", "11.98万元"],
    ["650标准版", "12.58万元"]
  ];

  return (
    <article
      className="relative w-[750px] overflow-hidden rounded-[30px] bg-white shadow-[0_24px_80px_rgba(0,0,0,0.16)] ring-1 ring-neutral-200"
      style={{ background: poster.background }}
    >
      <section className="relative min-h-[780px] px-10 pb-12 pt-9 text-white">
        <div className="flex items-center justify-between">
          <div className="text-4xl font-black tracking-[0.18em]">AION</div>
          <div className="rounded-full border border-white/70 px-4 py-1.5 text-xl font-semibold">国民好车</div>
        </div>

        <div className="relative mx-auto mt-16 h-[430px] w-[660px]">
          <div className="absolute left-5 top-20 h-[290px] w-[590px] -rotate-3 rounded-[34px] shadow-[0_24px_60px_rgba(11,74,122,0.28)]" style={{ background: poster.accentColor }} />
          <div className="absolute left-16 top-8 h-72 w-[500px]">
            <img src="/demo-car.svg" alt="AION i60 车型主视觉" className="h-full w-full object-contain drop-shadow-2xl" />
          </div>
          <div className="absolute right-10 top-14 flex items-end gap-3">
            <div className="h-24 w-14 rounded-full bg-yellow-100 shadow-lg" />
            <div className="h-16 w-10 rounded-full bg-white shadow-lg" />
            <div className="h-28 w-16 rounded-full bg-pink-100 shadow-lg" />
          </div>
          <div className="absolute bottom-4 left-28 right-10 text-center">
            <p className="text-3xl font-bold tracking-[0.16em]" style={{ color: poster.titleColor }}>{poster.subtitle}</p>
            <h2 className="mt-3 text-6xl font-black leading-tight tracking-normal" style={{ color: poster.titleColor }}>
              {poster.title}
            </h2>
            <p className="mt-3 text-2xl font-medium text-[#276fa7]">{poster.heroNote}</p>
          </div>
        </div>
      </section>

      <section className="px-12 pb-12">
        <div className="grid grid-cols-2 gap-x-8 gap-y-8">
          {poster.points.map((point) => {
            const [title, desc] = point.split(" ");
            return (
              <div key={point}>
                <p className="text-3xl font-black text-[#215d9a]">{title}</p>
                <p className="mt-1 text-xl font-semibold text-[#225f99]">
                  {desc ? point.replace(title, "").trim() : point}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      <section className="px-12 pb-14 text-center">
        <h3 className="text-2xl font-bold text-white">「预约试驾」</h3>
        <div className="mt-5 grid gap-4">
          {["请输入姓名（或称谓）", "请输入手机号码", "请选择意向车系"].map((placeholder) => (
            <div key={placeholder} className="h-12 rounded-md bg-white px-5 text-left text-lg leading-[48px] text-neutral-400 shadow-sm">
              {placeholder}
            </div>
          ))}
          <div className="grid grid-cols-2 gap-4">
            <div className="h-12 rounded-md bg-white px-5 text-left text-lg leading-[48px] text-neutral-400 shadow-sm">请选择省份</div>
            <div className="h-12 rounded-md bg-white px-5 text-left text-lg leading-[48px] text-neutral-400 shadow-sm">请选择城市</div>
          </div>
          <div className="h-12 rounded-md bg-white px-5 text-left text-lg leading-[48px] text-neutral-400 shadow-sm">请选择经销商</div>
        </div>
        <p className="mx-auto mt-4 max-w-[560px] text-xs leading-5 text-white/70">
          已阅读并同意活动规则，实际权益以门店审批、合同与当地政策为准。
        </p>
        <button className="mt-6 h-14 w-full rounded-md text-2xl font-black text-[#1f5f94]" style={{ background: poster.accentColor }}>
          {poster.cta}
        </button>
      </section>

      <section className="px-10 pb-14">
        <h3 className="text-center text-5xl font-light tracking-normal" style={{ color: poster.accentColor }}>爱是馈赠</h3>
        <p className="mt-3 text-center text-xl text-white/80">限时七重好礼</p>
        <div className="mt-8 grid grid-cols-2 gap-4">
          {benefitCards.map(([title, desc]) => (
            <div key={title} className="min-h-32 rounded-2xl bg-white px-6 py-5 shadow-[0_10px_28px_rgba(31,91,145,0.18)]">
              <p className="text-2xl font-black text-[#2263a0]">{title}</p>
              <p className="mt-2 text-lg font-semibold leading-7 text-[#1d4772]">{desc}</p>
            </div>
          ))}
        </div>
        <div className="mt-4 rounded-2xl bg-white px-7 py-6 text-center text-3xl font-black text-[#2263a0] shadow-[0_10px_28px_rgba(31,91,145,0.18)]">
          品质礼 <span className="mx-6 text-neutral-300">|</span> 烧一赔三
        </div>
      </section>

      <section className="px-10 pb-16">
        <h3 className="text-center text-5xl font-light tracking-normal" style={{ color: poster.accentColor }}>爱是心动</h3>
        <p className="mt-3 text-center text-xl text-white/80">国民智程</p>
        <div className="mt-8 rounded-2xl border border-white/25 bg-white/10 px-6 py-5 backdrop-blur">
          <div className="grid grid-cols-2 gap-x-8 gap-y-5">
            {prices.map(([name, price]) => (
              <div key={name} className="flex items-end justify-between border-b border-white/20 pb-3">
                <span className="text-lg text-white/85">{name}</span>
                <span className="text-2xl font-black text-white">{price}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-12 pb-20 text-center">
        <p className="text-4xl font-light leading-[1.5] text-white/90">星灵智行<br />星源增程</p>
        <p className="mt-8 text-xs leading-5 text-white/55">
          *页面为 Mock 预览，价格、权益和金融政策仅作样式演示，具体以官方发布及门店合同为准。
        </p>
      </section>

      {!compact ? <div className="pointer-events-none absolute inset-0 rounded-[30px] ring-1 ring-black/5" /> : null}
    </article>
  );
}

function applyNaturalLanguageEdit(current: PosterScheme, command: string) {
  let nextPoster = { ...current };
  const actions: string[] = [];
  const hex = command.match(/#[0-9a-fA-F]{6}/)?.[0];

  if (hex && /大标题|标题/.test(command) && /颜色|色/.test(command)) {
    nextPoster = { ...nextPoster, titleColor: hex };
    actions.push(`已把大标题颜色改成 ${hex}`);
  } else if (hex && /背景/.test(command)) {
    nextPoster = { ...nextPoster, background: hex };
    actions.push(`已把背景色改成 ${hex}`);
  } else if (hex && /强调|按钮|价格|首付/.test(command)) {
    nextPoster = { ...nextPoster, accentColor: hex };
    actions.push(`已把强调色改成 ${hex}`);
  }

  const titleMatch = command.match(/(?:标题|大标题)(?:改成|换成|写成)(.+)$/);
  if (titleMatch?.[1]?.trim()) {
    nextPoster = { ...nextPoster, title: titleMatch[1].trim().replace(/^["“]|["”]$/g, "") };
    actions.push("已更新大标题文案");
  }

  const ctaMatch = command.match(/(?:按钮|CTA|行动按钮)(?:文案)?(?:改成|换成|写成)(.+)$/i);
  if (ctaMatch?.[1]?.trim()) {
    nextPoster = { ...nextPoster, cta: ctaMatch[1].trim().replace(/^["“]|["”]$/g, "") };
    actions.push("已更新按钮文案");
  }

  const priceMatch = command.match(/(?:价格|首付|价格区)(?:文案)?(?:改成|换成|写成)(.+)$/);
  if (priceMatch?.[1]?.trim()) {
    nextPoster = { ...nextPoster, price: priceMatch[1].trim().replace(/^["“]|["”]$/g, "") };
    actions.push("已更新价格区文案");
  }

  if (actions.length === 0) {
    return {
      nextPoster,
      reply: "这条修改我先记录下来了。当前 Mock 版本已支持标题颜色、背景色、强调色、标题文案、按钮文案和价格文案修改。"
    };
  }

  return {
    nextPoster,
    reply: `${actions.join("，")}。左侧预览已同步更新。`
  };
}
