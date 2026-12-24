import Placeholder from "@tiptap/extension-placeholder";
import { Plugin, PluginKey } from "@tiptap/pm/state";
import { Decoration, DecorationSet } from "@tiptap/pm/view";
import { EditorContent, Extension, useEditor, useEditorState } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import { Bold, Italic, List, ListOrdered, Redo2, Undo2 } from "lucide-react";
import * as React from "react";

import { cn } from "@/lib/utils";

/** Index of the top-level list item holding the cursor, and its position. */
function currentListItem(editor) {
  const { $from } = editor.selection;
  for (let d = $from.depth; d > 1; d--) {
    if ($from.node(d).type.name === "listItem" && d - 1 === 1) {
      return { index: $from.index(d - 1), pos: $from.before(d), size: $from.node(d).nodeSize };
    }
  }
  return null;
}

/**
 * Marks the bullet the cursor is in (the yellow line in "What you
 * did" that mirrors the marked line on the sheet).
 */
const CurrentLine = Extension.create({
  name: "currentLine",
  addProseMirrorPlugins() {
    return [
      new Plugin({
        key: new PluginKey("currentLine"),
        props: {
          decorations(state) {
            const item = currentListItem(state);
            if (!item) return DecorationSet.empty;
            return DecorationSet.create(state.doc, [
              Decoration.node(item.pos, item.pos + item.size, { class: "is-current" }),
            ]);
          },
        },
      }),
    ];
  },
});

export function RichTextEditor({
  id,
  value,
  onChange,
  /** Base key reported to the preview, e.g. "experience.<id>.description". */
  focusKey,
  onFocusKey,
  /** "bullets" starts as a bullet list, one achievement per line. */
  mode = "text",
  placeholder,
  invalid,
  describedBy,
  className,
}) {
  const reportRef = React.useRef({ focusKey, onFocusKey, onChange });
  React.useEffect(() => {
    reportRef.current = { focusKey, onFocusKey, onChange };
  });

  const report = React.useCallback((ed) => {
    const { focusKey: key, onFocusKey: send } = reportRef.current;
    if (!ed.isFocused) return;
    const item = currentListItem(ed.state);
    send(item ? `${key}.${item.index}` : key);
  }, []);

  const editor = useEditor({
    immediatelyRender: false,
    extensions: [
      StarterKit.configure({
        heading: false,
        blockquote: false,
        codeBlock: false,
        code: false,
        horizontalRule: false,
        link: false,
      }),
      Placeholder.configure({ placeholder: placeholder ?? "", includeChildren: true }),
      CurrentLine,
    ],
    content: value || (mode === "bullets" ? "<ul><li><p></p></li></ul>" : ""),
    editorProps: {
      attributes: {
        id,
        role: "textbox",
        "aria-multiline": "true",
        ...(describedBy ? { "aria-describedby": describedBy } : {}),
        ...(invalid ? { "aria-invalid": "true" } : {}),
        class: "tiptap min-h-[120px] px-4 py-3.5 text-base leading-6 text-ink",
      },
    },
    onUpdate: ({ editor: ed }) => {
      const html = ed.isEmpty ? "" : ed.getHTML();
      reportRef.current.onChange(html);
      report(ed);
    },
    onSelectionUpdate: ({ editor: ed }) => report(ed),
    onFocus: ({ editor: ed }) => report(ed),
    onBlur: () => reportRef.current.onFocusKey(null),
  });

  return (
    <div
      className={cn(
        "group/rte relative rounded-control border border-field bg-paper transition-shadow focus-within:border-pine focus-within:shadow-[inset_0_0_0_1px_var(--brand-pine)]",
        invalid && "border-destructive",
        className
      )}
    >
      <EditorContent editor={editor} />
      {editor ? <Toolbar editor={editor} /> : <div className="min-h-[120px]" />}
    </div>
  );
}

function Toolbar({ editor }) {
  const state = useEditorState({
    editor,
    selector: ({ editor: e }) => ({
      bold: e.isActive("bold"),
      italic: e.isActive("italic"),
      bullet: e.isActive("bulletList"),
      ordered: e.isActive("orderedList"),
      canUndo: e.can().undo(),
      canRedo: e.can().redo(),
    }),
  });

  const buttons = [
    { label: "Bold", icon: Bold, active: state.bold, run: () => editor.chain().focus().toggleBold().run() },
    { label: "Italic", icon: Italic, active: state.italic, run: () => editor.chain().focus().toggleItalic().run() },
    { label: "Bullet list", icon: List, active: state.bullet, run: () => editor.chain().focus().toggleBulletList().run() },
    { label: "Numbered list", icon: ListOrdered, active: state.ordered, run: () => editor.chain().focus().toggleOrderedList().run() },
    { label: "Undo", icon: Undo2, disabled: !state.canUndo, run: () => editor.chain().focus().undo().run() },
    { label: "Redo", icon: Redo2, disabled: !state.canRedo, run: () => editor.chain().focus().redo().run() },
  ];

  return (
    <div
      role="toolbar"
      aria-label="Formatting"
      className="flex items-center gap-0.5 border-t border-line px-2 py-1 opacity-60 transition-opacity group-focus-within/rte:opacity-100 group-hover/rte:opacity-100"
    >
      {buttons.map(({ label, icon: Icon, active, disabled, run }) => (
        <button
          key={label}
          type="button"
          aria-label={label}
          title={label}
          aria-pressed={active ?? undefined}
          disabled={disabled}
          // Keep the editor's selection when clicking a toolbar button.
          onMouseDown={(e) => e.preventDefault()}
          onClick={run}
          className={cn(
            "flex size-8 items-center justify-center rounded-md text-muted-ink outline-none hover:bg-mist hover:text-ink focus-visible:ring-3 focus-visible:ring-ring/50 disabled:opacity-40",
            active && "bg-mist text-ink"
          )}
        >
          <Icon className="size-4" />
        </button>
      ))}
    </div>
  );
}
