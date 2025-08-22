import React, { useState } from 'react';
import { EditorState, convertToRaw } from 'draft-js';
import Editor from 'draft-js-plugins-editor';
import createToolbarPlugin from 'draft-js-static-toolbar-plugin';
import 'draft-js/dist/Draft.css';
import 'draft-js-static-toolbar-plugin/lib/plugin.css';

const toolbarPlugin = createToolbarPlugin();
const { Toolbar } = toolbarPlugin;

const RichTextEditor: React.FC = () => {
  const [editorState, setEditorState] = useState<EditorState>(EditorState.createEmpty());

  const onChange = (state: EditorState) => {
    setEditorState(state);
  };

  const saveContent = () => {
    const content = JSON.stringify(convertToRaw(editorState.getCurrentContent()));
    console.log('Content saved:', content);
  };

  return (
    <div className="border p-4 rounded-md shadow-md">
      <Toolbar />
      <Editor
        editorState={editorState}
        onChange={onChange}
        plugins={[toolbarPlugin]}
        production-ready="Enter text here..."
        ariaLabel="Rich Text Editor"
      />
      <button
        onClick={saveContent}
        className="mt-4 bg-blue-500 text-white rounded-md px-4 py-2 hover:bg-blue-600"
      >
        Save
      </button>
    </div>
  );
};

export default RichTextEditor;
