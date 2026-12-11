import React, { type CSSProperties } from "react";

export interface HeadingSegment {
  text: string;
  italic?: boolean;
}

interface SplitHeadingProps {
  lines: HeadingSegment[][];
  id?: string;
  delay?: number;
  className?: string;
}

export function SplitHeading({
  lines,
  id,
  delay = 150,
  className = "display",
}: SplitHeadingProps) {
  let wordIndex = 0;

  return (
    <h1 className={`${className} split-ready`} id={id} data-split="" data-split-delay={delay}>
      {lines.map((segments, lineIdx) => (
        <span className="split-line" key={lineIdx}>
          {segments.map((segment, segIdx) => {
            const words = segment.text.trim().split(/\s+/).filter(Boolean);
            return (
              <React.Fragment key={segIdx}>
                {segIdx > 0 ? " " : null}
                {words.map((word, wIdx) => {
                  const idx = wordIndex++;
                  const style = {
                    "--i": idx,
                    "--base": `${delay}ms`,
                  } as CSSProperties;
                  return (
                    <React.Fragment key={wIdx}>
                      {wIdx > 0 ? " " : null}
                      <span className="split-mask">
                        <span className="split-word" style={style}>
                          {segment.italic ? <em>{word}</em> : word}
                        </span>
                      </span>
                    </React.Fragment>
                  );
                })}
              </React.Fragment>
            );
          })}
        </span>
      ))}
    </h1>
  );
}
