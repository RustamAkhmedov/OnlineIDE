"use strict"

import {ViewHandler} from "./view/ViewHandler.js";

import {CategoryList} from "./model/CategoryList.js";

import {CRUDService} from "./service/CRUDService.js";
import {Judge0Service} from "./service/Judge0Service.js";

// supported Languages Object
export const supportedLanguages = {
    71: "python",
    62: "java",
    50: "c",
    54: "cpp",
    51: "csharp",
    63: "javascript",
    74: "typescript",
    68: "php",
    72: "ruby",
    60: "go",
    73: "rust",
    78: "kotlin",
    83: "swift",
};

// startup Project (needs editor)
require.config({
    paths: {
        'vs': 'https://cdnjs.cloudflare.com/ajax/libs/monaco-editor/0.45.0/min/vs'
    }
});

require(['vs/editor/editor.main'], async function () {
    window.editor = monaco.editor.create(document.getElementById('editor'), {
        theme: "vs-light",
        automaticLayout: true
    });

    window.setEditorLanguage = function(lang) {
        monaco.editor.setModelLanguage(window.editor.getModel(), lang);
    };

    // service
    let crudService = new CRUDService("http://localhost:3000")
    // website
    let judgeService = new Judge0Service("https://ce.judge0.com")

    // localy run
    //let judgeService = new Judge0Service("http://localhost:2358")

    // creating categorylist
    let categoryList = new CategoryList(crudService, judgeService)

    // starting & Binding
    let start = new ViewHandler(categoryList, "code-user-input", "code-console-output", "language", "projects", "categories-list");
    start.bind("categories-add", "new-project-btn", "delete-project-btn","run", "save", "mode-toggle");
    categoryList.init(() => {
        start.renderCategories()
    })
});



