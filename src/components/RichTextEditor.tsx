import React from 'react';
import { EditorState, convertToRaw } from 'draft-js';
import Editor from 'draft-js-plugins-editor';
import 'draft-js/dist/Draft.css';

interface RichTextEditorProps {
  onChange: (content: string) => void;
  initialContent?: string;
}

const RichTextEditor: React.FC<RichTextEditorProps> = ({ onChange, initialContent }) => {
  const [editorState, setEditorState] = React.useState(
    EditorState.createEmpty()
  );

  const handleEditorChange = (state: EditorState) => {
    setEditorState(state);
    onChange(JSON.stringify(convertToRaw(state.getCurrentContent())));
  };

  return (
    <div className="border p-2">
      <Editor
        editorState={editorState}
        onChange={handleEditorChange}
        production-ready="Start typing..."
        ariaLabel="Rich text editor"
      />
    </div>
  );
};

export default RichTextEditor;