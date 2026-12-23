import { Refractor, hasLanguage, registerLanguage } from "react-refractor";
import bash from "refractor/bash";
import css from "refractor/css";
import graphql from "refractor/graphql";
import java from "refractor/java";
import js from "refractor/javascript";
import json from "refractor/json";
import jsx from "refractor/jsx";
import markdown from "refractor/markdown";
import html from "refractor/markup";
import python from "refractor/python";
import rust from "refractor/rust";
import scss from "refractor/scss";
import solidity from "refractor/solidity";
import sql from "refractor/sql";
import tsx from "refractor/tsx";
import ts from "refractor/typescript";
import yaml from "refractor/yaml";
import { CopyButton } from "./CopyButton";

for (const language of [
  ...[bash, css, graphql, java, js, json, jsx, markdown, html],
  ...[python, rust, scss, solidity, sql, tsx, ts, yaml],
]) {
  registerLanguage(language);
}

type Props = {
  value: { code?: string; language?: string; filename?: string | null };
  copyLabel: string;
};

export function CodeBlock({ value, copyLabel }: Props) {
  const code = value.code ?? "";
  const className =
    "rounded-b-lg border-x border-b border-zinc-200 text-sm tracking-normal dark:border-zinc-800";

  return (
    <div className="my-6">
      <div className="flex translate-y-2 items-center justify-between rounded-t-lg border border-zinc-200 bg-zinc-50 px-4 py-3 dark:border-zinc-800 dark:bg-[#141414]">
        <p className="text-sm">{value.filename}</p>
        <CopyButton content={code} label={copyLabel} />
      </div>
      {value.language && hasLanguage(value.language) ? (
        <Refractor
          language={value.language}
          value={code}
          className={className}
        />
      ) : (
        <pre className={`refractor language-text ${className}`}>
          <code>{code}</code>
        </pre>
      )}
    </div>
  );
}
