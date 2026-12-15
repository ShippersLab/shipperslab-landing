"use client";

import { motion } from "motion/react";
import { Fragment } from "react";

const HIDDEN = { opacity: 0, filter: "blur(4px)" };
const SHOWN = { opacity: 1, filter: "blur(0px)" };

function wordOffset(words: readonly string[], index: number) {
  return words.slice(0, index).reduce((total, word) => total + word.length + 1, 0);
}

export function SmoothText({
  text,
  reduce,
  active = true,
  delay = 0,
  speed = 0.025,
  className,
}: {
  text: string;
  reduce: boolean;
  active?: boolean;
  delay?: number;
  speed?: number;
  className?: string;
}) {
  const words = text.split(" ");

  return (
    <span className={className}>
      {words.map((word, wordIndex) => (
        <Fragment key={`${word}-${wordIndex}`}>
          <span className="inline-block whitespace-nowrap">
            {Array.from(word).map((char, index) => (
              <motion.span
                key={`${char}-${index}`}
                initial={reduce ? false : HIDDEN}
                animate={active || reduce ? SHOWN : HIDDEN}
                transition={
                  reduce
                    ? { duration: 0 }
                    : {
                        duration: 0.25,
                        delay: delay + (wordOffset(words, wordIndex) + index) * speed,
                      }
                }
                className="inline-block"
              >
                {char}
              </motion.span>
            ))}
          </span>
          {wordIndex < words.length - 1 ? " " : null}
        </Fragment>
      ))}
    </span>
  );
}
