"use strict"

export { Project }

let id = 0;

function Project(name, code = "", language = "-1", input = "", result = "") {
    this.id = null;
    this.name = name;
    this.code = code;
    this.language = language;
    this.input = input;
    this.result = result;
}

// ---------- Getter ----------

Project.prototype.getProjectId = function () {
    return this.id;
}

Project.prototype.setProjectId = function (id) {
    this.id = id;
}

Project.prototype.getName = function () {
    return this.name;
}

Project.prototype.getCode = function () {
    return this.code;
}

Project.prototype.getLanguage = function () {
    return this.language;
}

Project.prototype.getInput = function () {
    return this.input;
}

Project.prototype.getResult = function () {
    return this.result;
}

// ---------- Setter ----------

Project.prototype.setName = function (name) {
    this.name = name;
}

Project.prototype.setCode = function (code) {
    this.code = code;
}

Project.prototype.setLanguage = function (language) {
    this.language = language;
}

Project.prototype.setInput = function (input) {
    this.input = input;
}

Project.prototype.setResult = function (result) {
    this.result = result;
}

// json

// Kein prototype, damit es statisch wird
Project.fromJSON = function (json) {
    let p = new Project(json.name, json.code, json.language, json.input, json.result);
    p.id = String(json.id);
    return p;
}

Project.prototype.toJSON = function () {
    return {
        id: this.id,
        name: this.name,
        code: this.code,
        language: this.language,
        input: this.input,
        result: this.result
    };
}

Project.prototype.toRunJSON = function () {
    return {
        "source_code": this.code,
        "language_id": Number(this.language),
        "stdin": this.input
    }
}
