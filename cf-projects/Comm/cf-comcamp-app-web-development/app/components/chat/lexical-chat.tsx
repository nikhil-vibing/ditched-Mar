/**
 * NOTE: exploring this option if it can be implimented
 * /


import { AutoFocusPlugin } from "@lexical/react/LexicalAutoFocusPlugin";
import { LexicalComposer } from "@lexical/react/LexicalComposer";
import { useLexicalComposerContext } from "@lexical/react/LexicalComposerContext";
import { ContentEditable } from "@lexical/react/LexicalContentEditable";
import { HistoryPlugin } from "@lexical/react/LexicalHistoryPlugin";
import { OnChangePlugin } from "@lexical/react/LexicalOnChangePlugin";
import { PlainTextPlugin } from "@lexical/react/LexicalPlainTextPlugin";
import { $getRoot, COMMAND_PRIORITY_HIGH, KEY_ENTER_COMMAND, RootNode, TextNode, type LexicalEditor, type LexicalNode } from "lexical";
import React, { useCallback, useMemo, useState } from "react";
import { BeautifulMentionsPlugin, BeautifulMentionNode, $isBeautifulMentionNode } from "lexical-beautiful-mentions";

import { LexicalErrorBoundary } from "@lexical/react/LexicalErrorBoundary";
import { RichTextPlugin } from "@lexical/react/LexicalRichTextPlugin";

/**
 * Drop-in Chat UI demo using Lexical as a plain-text input.
 * - Shift+Enter inserts a newline and grows the input
 * - Enter (without Shift) sends the message via onSend()
 * - PlainTextPlugin ensures no rich text — easy to add mentions later
 *
 * Usage:
 * <ChatDemo />
 *
 * Install deps:
 *   npm i lexical @lexical/react
 */

// --- Small utility: placeholder component ---
function Placeholder() {
      return <div className="pointer-events-none absolute left-3 top-2.5 select-none text-sm text-zinc-400">Type a message (Shift+Enter = newline)</div>;
}

// --- Plugin that submits on Enter (without Shift) ---
function SubmitOnEnterPlugin({ onSend }: { onSend: (text: string, editor: LexicalEditor) => void }) {
      const [editor] = useLexicalComposerContext();
      function logAndExtractNodes(node: RootNode | LexicalNode) {
            console.log("Node type:", node.getType(), "Key:", node.getKey());

            // Example: If node is a TextNode, log its text content
            if (node instanceof TextNode) {
                  console.log("Text content:", node.getTextContent());
            }

            // Example: Add more checks for your custom node types here
            // if (node instanceof MyCustomNode) {
            //   console.log('Custom value:', node.getFoo());
            // }

            // Recursively process child nodes if any
            node.getChildren().forEach((child) => logAndExtractNodes(child));
      }

      const getMentions = () => {
            editor.getEditorState().read(() => {
                  const root = $getRoot();
                  logAndExtractNodes(root);
            });
      };

      React.useEffect(() => {
            return editor.registerCommand(
                  KEY_ENTER_COMMAND,
                  (event: KeyboardEvent) => {
                        getMentions();
                        if (!event.shiftKey) {
                              event.preventDefault();
                              // Read current plain text
                              let text = "";
                              editor.getEditorState().read(() => {
                                    text = $getRoot().getTextContent().trim();
                              });
                              if (text.length > 0) {
                                    onSend(text, editor);
                              }
                              return true; // handled
                        }
                        return false; // let Shift+Enter fall through to insert newline
                  },
                  COMMAND_PRIORITY_HIGH,
            );
      }, [editor, onSend]);

      return null;
}

const mentionItems = {
      "@": ["Anton", "Boris", "Catherine", "Dmitri", "Elena", "Felix", { value: "Gina", id: "1", avatar: null }, { value: "Gina", id: "2", avatar: "https://example.com/avatars/1.jpg" }],
      "#": ["Apple", "Banana", "Cherry", "Date", "Elderberry", "Fig", "Grape"],
      "due:": ["Today", "Tomorrow", "01-01-2023"],
      "rec:": ["week", "month", "year"],
      "\\w+:": [],
      // "@": ["dsa", "da", "Dasadas"],
};

// --- ChatInput built on Lexical ---

const initialConfig = {
      namespace: "chat-input",
      onError: (e: Error) => console.error(e),
      theme: {
            // keep theme minimal; Tailwind classes style ContentEditable
            beautifulMentions: {
                  "@": "bg-red-400",
            },
      },
      nodes: [BeautifulMentionNode], // plain text only
};

export function ChatInput({ onSend, disabled }: { onSend: (text: string) => void; disabled?: boolean }) {
      const handleSend = useCallback(
            (text: string, editor: LexicalEditor) => {
                  onSend(text);
                  // Clear editor content and keep focus
                  editor.update(() => {
                        $getRoot().clear();
                  });
                  // Re-focus after clear for quick typing
                  requestAnimationFrame(() => editor.focus());
            },
            [onSend],
      );

      //
      //   const [editor] = useLexicalComposerContext();
      //
      // function getMentions() {
      //
      //   editor.update(() => {
      //     const mentions: Array<{
      //       trigger: string;
      //       value: string;
      //       data?: Record<string, any>;
      //     }> = [];
      //
      //     const root = editor.getRo ;
      //     root.getAllChildren().forEach(node => {
      //       traverseNode(node); // recursive helper
      //     });
      //
      //     function traverseNode(node) {
      //       if ($isBeautifulMentionNode(node)) {
      //         const trigger = node.getTrigger();
      //         const value = node.getValue();
      //         const data = node.getData();
      //         mentions.push({ trigger, value, data });
      //       }
      //       node.getChildren().forEach(child => traverseNode(child));
      //     }
      //
      //     console.log("All mentions:", mentions);
      //   });
      // }

      return (
            <div className="w-full">
                  <LexicalComposer initialConfig={initialConfig}>
                        <div className={"relative rounded-2xl border border-zinc-800 bg-zinc-900/60 " + "focus-within:border-zinc-600"}>
                              {/* <PlainTextPlugin */}
                              {/*       ErrorBoundary={(e) => <div>{e.children}Error occerd in text editor</div>} */}
                              {/*       contentEditable={ */}
                              {/*             <ContentEditable */}
                              {/*                   className={ */}
                              {/*                         "max-h-40 min-h-[44px] w-full resize-none overflow-y-auto rounded-2xl " + */}
                              {/*                         "px-3 py-2 text-sm text-zinc-100 outline-none placeholder-zinc-400 " + */}
                              {/*                         "[&:has(>div:empty)]:text-zinc-400" */}
                              {/*                   } */}
                              {/*                   aria-label="Chat input" */}
                              {/*                   spellCheck */}
                              {/*             /> */}
                              {/*       } */}
                              {/*       placeholder={<Placeholder />} */}
                              {/* /> */}

                              <RichTextPlugin // 👈 use the RichTextPlugin to get clipboard support for mentions
                                    ErrorBoundary={LexicalErrorBoundary}
                                    contentEditable={
                                          <ContentEditable
                                                className={
                                                      "max-h-40 min-h-[44px] w-full resize-none overflow-y-auto rounded-2xl " +
                                                      "px-3 py-2 text-sm text-zinc-100 outline-none placeholder-zinc-400 " +
                                                      "[&:has(>div:empty)]:text-zinc-400"
                                                }
                                                aria-label="Chat input"
                                                spellCheck
                                          />
                                    }
                                    placeholder={<Placeholder />}
                              />

                              <BeautifulMentionsPlugin
                                    items={mentionItems}
                                    onMenuItemSelect={(v) => {
                                          console.log(v);
                                    }}
                              />

                              {/* <HistoryPlugin /> */}
                              {/* <AutoFocusPlugin /> */}
                              {/**/}
                              {/* Keep external state in sync if you want (optional) */}
                              {/* <OnChangePlugin */}
                              {/*       onChange={() => { */}
                              {/*             // no-op; plain text is read at submit time */}
                              {/*       }} */}
                              {/* /> */}

                              <SubmitOnEnterPlugin onSend={handleSend} />

                              {/* Send button for accessibility / mouse users */}
                              <div className="absolute bottom-1.5 right-1.5">
                                    <button
                                          type="button"
                                          disabled={disabled}
                                          onClick={() => {
                                                // Read text and send if non-empty
                                                const editor = (window as any).___lexicalEditor as LexicalEditor | undefined;
                                          }}
                                          className="rounded-xl bg-zinc-700 px-3 py-1.5 text-xs font-medium text-white hover:bg-zinc-600 disabled:opacity-40"
                                    >
                                          Send
                                    </button>
                              </div>
                        </div>
                  </LexicalComposer>
            </div>
      );
}
