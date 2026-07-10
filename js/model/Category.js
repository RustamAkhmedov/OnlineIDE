"use strict"

export {Category}

function Category(name) {
    this.id = null;
    this.name = name
    this.projects = [];
}

Category.prototype.getName = function () {
    return this.name;
}

Category.prototype.getCategoryLength = function () {
    return this.projects.length;
}

Category.prototype.add = function (p){
    this.projects.push(p);
}

Category.prototype.getCategoryId = function () {
    return this.id;
}

Category.prototype.setCategoryId = function (id) {
    this.id = id;
}

Category.prototype.getProjectById = function (id) {
    for( let elem of this.projects) {
        if(elem.getProjectId() === id) {
            return elem;
        }
    }
    return null;
}

Category.prototype.deleteByProjectId = function (id) {
    for(let i = 0; i<this.projects.length; i++) {
        if(this.projects[i].getProjectId() === String(id)) {
            this.projects.splice(i, 1);
        }
    }
}

Category.prototype.getByIndex = function (i) {
    return this.projects[i];
}

Category.prototype.deleteByProjectIndex = function (index) {
    this.projects.splice(index, 1);
}

// json

// Kein prototype, damit es statisch wird
Category.fromJSON = function (json, projectMap) {
    const c = new Category(json.name);
    c.id = String(json.id);

    let ids = json.projectIds || [];

    ids.forEach(pid => {
        c.add(projectMap.get(String(pid)));
    });

    return c;
}

Category.prototype.toJSON = function () {
    return {
        id: this.id,
        name: this.name,
        projectIds: this.projects.map(p => String(p.id))
    };
}
