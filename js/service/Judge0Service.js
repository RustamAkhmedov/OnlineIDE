"use strict"

export {Judge0Service}

function Judge0Service(apiUrl) {
    this.api = apiUrl
}

Judge0Service.prototype.run = function (project, callback) {
    let xhr = new XMLHttpRequest();
    xhr.open("POST", `${this.api}/submissions?wait=true`)
    xhr.responseType = 'json';
    xhr.setRequestHeader("Content-Type", "application/json");
    xhr.send(JSON.stringify(project.toRunJSON()));

    xhr.onload = () => {
        callback(xhr.response)
    }
}