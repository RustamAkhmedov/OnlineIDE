"use strict"

export { CRUDService };

function CRUDService(apiUrl) {
    this.api = apiUrl;
}

CRUDService.prototype.xhrPrepare = function (url, method){
    let xhr = new XMLHttpRequest();
    xhr.open(method, url)
    xhr.responseType = 'json';
    return xhr;
}

// PROJECTS
CRUDService.prototype.getProjects = function (callback) {
    let xhr = this.xhrPrepare(`${this.api}/projects`, "GET")
    xhr.send();
    xhr.onload = () => {
        if (xhr.status !== 200) {
            alert(`Error ${xhr.status}: ${xhr.statusText}`);
        } else {
            callback(xhr.response)
        }
    }
};

CRUDService.prototype.createProject = function (project, callback) {
    let xhr = this.xhrPrepare(`${this.api}/projects`, "POST")
    xhr.setRequestHeader("Content-Type", "application/json");
    xhr.send(JSON.stringify(project.toJSON()));

    xhr.onload = () => {
        if (xhr.status !== 201) {
            alert(`Error ${xhr.status}: ${xhr.statusText}`);
        } else {
            callback(xhr.response)
        }
    }
}

CRUDService.prototype.updateProject = function (project, callback) {
    let xhr = this.xhrPrepare(`${this.api}/projects/${project.id}`, "PUT")
    xhr.setRequestHeader("Content-Type", "application/json");
    xhr.send(JSON.stringify(project.toJSON()));

    xhr.onload = () => {
        if (xhr.status !== 200) {
            alert(`Error ${xhr.status}: ${xhr.statusText}`);
        } else {
            callback(xhr.response)
        }
    }
}

CRUDService.prototype.deleteProject = function (id, callback) {
    let xhr = this.xhrPrepare(`${this.api}/projects/${id}`, "DELETE")
    xhr.send()

    xhr.onload = () => {
        if (xhr.status !== 200) {
            alert(`Error ${xhr.status}: ${xhr.statusText}`);
        } else {
            callback()
        }
    }
}

// CATEGORIES
CRUDService.prototype.getCategories = function (callback) {
    let xhr = this.xhrPrepare(`${this.api}/categories`, "GET")
    xhr.send();
    xhr.onload = () => {
        if (xhr.status !== 200) {
            alert(`Error ${xhr.status}: ${xhr.statusText}`);
        } else {
            callback(xhr.response)
        }
    }
}

CRUDService.prototype.createCategory = function (category, callback) {
    let xhr = this.xhrPrepare(`${this.api}/categories`, "POST")
    xhr.setRequestHeader("Content-Type", "application/json");
    xhr.send(JSON.stringify(category.toJSON()));

    xhr.onload = () => {
        if (xhr.status !== 201) {
            alert(`Error ${xhr.status}: ${xhr.statusText}`);
        } else {
            callback(xhr.response)
        }
    }
}

CRUDService.prototype.updateCategory = function (category, callback) {
    let xhr = this.xhrPrepare(`${this.api}/categories/${category.id}`, "PUT")
    xhr.setRequestHeader("Content-Type", "application/json");
    xhr.send(JSON.stringify(category.toJSON()));

    xhr.onload = () => {
        if (xhr.status !== 200) {
            alert(`Error ${xhr.status}: ${xhr.statusText}`);
        } else {
            callback(xhr.response)
        }
    }
}

CRUDService.prototype.deleteCategory = function (id, callback) {
    let xhr = this.xhrPrepare(`${this.api}/categories/${id}`, "DELETE")
    xhr.send()

    xhr.onload = () => {
        if (xhr.status !== 200) {
            alert(`Error ${xhr.status}: ${xhr.statusText}`);
        } else {
            callback()
        }
    }
}

