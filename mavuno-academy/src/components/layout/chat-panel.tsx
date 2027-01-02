"use client";

import Link from "next/link";
import { ArrowUp, X } from "lucide-react";
import * as m from "motion/react-m";
import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type FormEvent,
  type KeyboardEvent,
} from "react";
import { Mark } from "@/components/ui/brand";
import { greeting, reply, suggestions, type Answer } from "@/content/assistant";

type Message = { id: number } & (
  { from: "visitor"; text: string } | { from: "assistant"; answer: Answer }
);

const ease = [0.22, 0.8, 0.24, 1] as const;

/** Lifts the panel above the on-screen keyboard, which iOS draws over the page. */
function useKeyboardInset() {
  const [view, setView] = useState({ inset: 0, height: 0 });
  useEffect(() => {
    const viewport = window.visualViewport;
    if (!viewport) return;
    const update = () =>
      setView({
        inset: Math.max(
          0,
          Math.round(window.innerHeight - viewport.height - viewport.offsetTop),
        ),
        height: Math.round(viewport.height),
      });
    update();
    viewport.addEventListener("resize", update);
    viewport.addEventListener("scroll", update);
    return () => {
      viewport.removeEventListener("resize", update);
      viewport.removeEventListener("scroll", update);
    };
  }, []);
  return view;
}

function AnswerBubble({
  answer,
  onFollow,
}: {
  answer: Answer;
  onFollow: () => void;
}) {
  const linkClass =
    "inline-flex min-h-10 items-center rounded-full bg-green px-4 text-[0.9rem] font-semibold text-white transition-colors hover:bg-green-deep active:bg-green-deep";
  return (
    <div className="max-w-[88%] rounded-2xl rounded-bl-sm bg-white px-4 py-3">
      <p>{answer.text}</p>
      {answer.list && (
        <ul className="mt-2 border-t border-green/20">
          {answer.list.map((item) => (
            <li key={item} className="border-b border-green/20 py-1.5">
              {item}
            </li>
          ))}
        </ul>
      )}
      {answer.links && (
        <div className="mt-3 flex flex-wrap gap-2 pb-1">
          {answer.links.map((link) =>
            link.href.startsWith("/") ? (
              <Link
                key={link.label}
                href={link.href}
                onClick={onFollow}
                className={linkClass}
              >
                {link.label}
              </Link>
            ) : (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noreferrer"
                className={linkClass}
              >
                {link.label}
              </a>
            ),
          )}
        </div>
      )}
    </div>
  );
}

export default function ChatPanel({
  open,
  onClose,
}: {
  open: boolean;
  /** `restoreFocus` is false when the visitor followed a link out of the chat. */
  onClose: (restoreFocus: boolean) => void;
}) {
  const [messages, setMessages] = useState<Message[]>([
    { id: 0, from: "assistant", answer: greeting },
  ]);
  const [typing, setTyping] = useState(false);
  const [asked, setAsked] = useState<string[]>([]);
  const panel = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const log = useRef<HTMLDivElement>(null);
  const timer = useRef<number | undefined>(undefined);
  const { inset, height } = useKeyboardInset();

  useEffect(() => {
    if (!open) return;
    // On a phone, focusing the field would throw the keyboard up at once.
    const target = window.matchMedia("(hover: hover)").matches
      ? input.current
      : panel.current;
    target?.focus({ preventScroll: true });
  }, [open]);

  useEffect(() => {
    log.current?.scrollTo({ top: log.current.scrollHeight });
  }, [messages, typing, inset]);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const ask = (text: string) => {
    const question = text.trim();
    if (!question || typing) return;
    setMessages((all) => [
      ...all,
      { id: all.length, from: "visitor", text: question },
    ]);
    setAsked((all) => [...all, question]);
    setTyping(true);
    timer.current = window.setTimeout(() => {
      setTyping(false);
      setMessages((all) => [
        ...all,
        { id: all.length, from: "assistant", answer: reply(question) },
      ]);
    }, 750);
  };

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!input.current || typing) return;
    ask(input.current.value);
    input.current.value = "";
  };

  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key === "Escape") onClose(true);
  };

  const next = suggestions.filter((item) => !asked.includes(item)).slice(0, 4);

  return (
    <div
      ref={panel}
      role="dialog"
      aria-label="Ask Mavuno, automated assistant"
      tabIndex={-1}
      inert={!open}
      onKeyDown={onKeyDown}
      style={
        {
          "--keyboard": `${inset}px`,
          "--view": height ? `${height}px` : "100dvh",
        } as CSSProperties
      }
      className={`fixed inset-x-0 bottom-(--keyboard) z-50 flex h-[min(calc(var(--view)-1.5rem),38rem)] origin-bottom-right flex-col overflow-hidden rounded-t-3xl bg-ivory text-charcoal shadow-[0_24px_70px_rgb(11_40_33/0.35)] outline-none transition-[translate,scale,opacity,visibility] duration-500 ease-out-soft sm:right-4 sm:bottom-4 sm:left-auto sm:w-[25rem] sm:rounded-3xl ${
        open
          ? "visible opacity-100 starting:translate-y-10 starting:scale-95 starting:opacity-0"
          : "invisible translate-y-10 scale-95 opacity-0"
      }`}
    >
      <div className="bg-green text-white">
        <div className="flex items-center gap-3 py-3.5 pr-3 pl-4">
          <span className="grid size-11 shrink-0 place-items-center rounded-full bg-green-deep">
            <Mark className="h-5 w-auto text-gold" />
          </span>
          <div className="min-w-0 flex-1">
            <p className="font-display text-[1.25rem] leading-tight">
              Ask Mavuno
            </p>
            <p className="small text-white/85">Automated assistant</p>
          </div>
          <button
            type="button"
            onClick={() => onClose(true)}
            aria-label="Close chat"
            className="grid size-11 place-items-center rounded-full transition-colors hover:bg-white/15 active:bg-white/15"
          >
            <X aria-hidden="true" className="size-5" />
          </button>
        </div>
        <div aria-hidden="true" className="frieze text-gold" />
      </div>

      <div
        ref={log}
        role="log"
        aria-label="Conversation"
        tabIndex={0}
        className="flex flex-1 flex-col gap-3 overflow-y-auto overscroll-contain p-4 text-[0.975rem] leading-normal"
      >
        {messages.map((message) => (
          <m.div
            key={message.id}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease }}
            className={message.from === "visitor" ? "flex justify-end" : ""}
          >
            <span className="sr-only">
              {message.from === "visitor" ? "You: " : "Assistant: "}
            </span>
            {message.from === "visitor" ? (
              <p className="max-w-[82%] rounded-2xl rounded-br-sm bg-green px-4 py-2.5 break-words text-white">
                {message.text}
              </p>
            ) : (
              <AnswerBubble
                answer={message.answer}
                onFollow={() => onClose(false)}
              />
            )}
          </m.div>
        ))}

        {typing ? (
          <div className="flex w-fit gap-1.5 rounded-2xl rounded-bl-sm bg-white px-4 py-4">
            <span className="sr-only">Assistant is typing</span>
            {[0, 1, 2].map((dot) => (
              <span
                key={dot}
                aria-hidden="true"
                className="size-2 animate-[typing_1s_ease-in-out_infinite] rounded-full bg-green"
                style={{ animationDelay: `${dot * 0.15}s` }}
              />
            ))}
          </div>
        ) : (
          next.length > 0 && (
            <div className="flex flex-wrap gap-2 pt-1">
              {next.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => ask(item)}
                  className="min-h-10 rounded-full px-4 text-left text-[0.9rem] font-semibold text-green shadow-[inset_0_0_0_1px_currentColor] transition-colors hover:bg-green hover:text-white active:bg-green active:text-white"
                >
                  {item}
                </button>
              ))}
            </div>
          )
        )}
      </div>

      <form
        onSubmit={onSubmit}
        className="border-t border-green/20 bg-white px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]"
      >
        <div className="flex items-center gap-2">
          <input
            ref={input}
            type="text"
            name="question"
            aria-label="Your question"
            placeholder="Type a question"
            autoComplete="off"
            enterKeyHint="send"
            maxLength={300}
            className="min-h-12 min-w-0 flex-1 rounded-full bg-ivory px-5 text-[1.0625rem] shadow-[inset_0_0_0_1px_rgb(18_59_50/0.55)] outline-none placeholder:text-stone focus:shadow-[inset_0_0_0_2px_var(--color-green)]"
          />
          <button
            type="submit"
            aria-label="Send"
            className="grid size-12 shrink-0 place-items-center rounded-full bg-gold text-green-deep transition-[background-color,color,scale] duration-300 hover:bg-green hover:text-white active:scale-95"
          >
            <ArrowUp aria-hidden="true" className="size-5" />
          </button>
        </div>
        <p className="mt-2 text-center text-[0.8rem] leading-snug text-stone">
          A demonstration. What you type stays in this browser.
        </p>
      </form>
    </div>
  );
}
